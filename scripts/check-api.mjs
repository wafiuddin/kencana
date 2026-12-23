import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { format, resolveConfig } from 'prettier'
import ts from 'typescript'
import manifest from '../package.json' with { type: 'json' }

const file = 'tests/api.json'
const args = process.argv.slice(2)
assert.ok(
  !args.length || (args.length === 1 && args[0] === '--update'),
  'Usage: node scripts/check-api.mjs [--update]',
)
const require = createRequire(import.meta.url)
const keys = (value) => Object.keys(value).sort()
const sorted = (object) => Object.fromEntries(keys(object).map((key) => [key, object[key]]))
const entries = Object.values(manifest.exports).filter((entry) => entry.types)
const program = ts.createProgram(
  entries.map((entry) => entry.types),
  {
    module: ts.ModuleKind.NodeNext,
    target: ts.ScriptTarget.ES2022,
    strict: true,
    exactOptionalPropertyTypes: true,
    types: [],
  },
)
const checker = program.getTypeChecker()
const diagnostics = ts.getPreEmitDiagnostics(program)
if (diagnostics.length)
  throw new Error(
    ts.formatDiagnostics(diagnostics, ts.createCompilerHost(program.getCompilerOptions())),
  )
const root = program.getSourceFile(manifest.types)
const describe = (type, flags = 0) =>
  checker.typeToString(
    type,
    root,
    flags |
      ts.TypeFormatFlags.NoTruncation |
      ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope |
      ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType,
  )
const typeOf = (symbol) => checker.getTypeOfSymbolAtLocation(symbol, root)
const getExports = (symbol) => checker.getExportsOfModule(symbol)
const resolve = (symbol) =>
  symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol

// Read registration metadata without constructing elements or running a browser.
function registrations(define, names) {
  const registry = new Map()
  assert.equal(globalThis.customElements, undefined, 'Run this check in Node')
  try {
    globalThis.customElements = {
      get: (name) => registry.get(name),
      define: (name, ctor) =>
        registry.set(name, {
          attributes: [...(ctor.observedAttributes ?? [])].sort().join(' '),
          ...(ctor.formAssociated && { formAssociated: true }),
        }),
    }
    define()
  } finally {
    delete globalThis.customElements
  }
  assert.deepEqual([...registry.keys()].sort(), [...names].sort())
  return sorted(Object.fromEntries(registry))
}

// Token and icon values can change. Their declared keys must still match the runtime.
function checkData(value, type, name) {
  if (Array.isArray(value) || !value || typeof value !== 'object') return
  assert.deepEqual(
    keys(value),
    type
      .getProperties()
      .map((prop) => prop.name)
      .sort(),
    name,
  )
  for (const key of keys(value)) {
    if (typeof value[key] === 'object')
      checkData(value[key], typeOf(type.getProperty(key)), name + '.' + key)
  }
}

const plus = await import(manifest.name + '/plus')
const api = await import(manifest.name)
const core = registrations(api.defineKencana, api.tagNames)
const optional = registrations(plus.defineKencanaPlus, plus.plusTagNames)
const elements = sorted({ ...core, ...optional })
const cjsCore = require(manifest.name)
const cjsPlus = require(manifest.name + '/plus')
assert.deepEqual(registrations(cjsCore.defineKencana, cjsCore.tagNames), core)
assert.deepEqual(registrations(cjsPlus.defineKencanaPlus, cjsPlus.plusTagNames), optional)
const exports = {}
const shared = {}
for (const key of keys(manifest.exports)) {
  const entry = manifest.exports[key]
  if (typeof entry === 'string') {
    exports[key] = 'asset'
    continue
  }
  const name = manifest.name + key.slice(1)
  const esm = await import(name)
  const cjs = require(name)
  const values = {}
  const types = []
  const source = program.getSourceFile(entry.types)
  for (const item of getExports(checker.getSymbolAtLocation(source))) {
    const symbol = resolve(item)
    if (symbol.flags & ts.SymbolFlags.Value) {
      const type = typeOf(symbol)
      assert.equal(typeof esm[item.name], typeof cjs[item.name])
      if (typeof esm[item.name] === 'function') values[item.name] = describe(type)
      else {
        assert.deepEqual(esm[item.name], cjs[item.name], item.name + ' module formats')
        checkData(esm[item.name], type, item.name)
        values[item.name] = Array.isArray(esm[item.name]) ? 'list' : 'map'
      }
    }
    if (symbol.flags & ts.SymbolFlags.Type) {
      types.push(item.name)
      shared[item.name] = checker.getDeclaredTypeOfSymbol(symbol)
    }
  }
  assert.deepEqual(keys(esm), keys(values), name + ' ESM declarations')
  assert.deepEqual(keys(cjs), keys(values), name + ' CommonJS declarations')
  const surface = { values: sorted(values), types: types.sort() }
  if (key === './react') assert.deepEqual(surface, exports['.'])
  exports[key] = key === './react' ? 'same exports as .' : surface
}

// Resolve properties on the shipped DOM and React maps. Inherited package members count,
// while platform declarations, framework defaults and lifecycle hooks stay out of the baseline.
const aliases = new Map(Object.entries(shared).map(([name, type]) => [type, name]))
const lifecycle =
  /^(connected|connectedMove|disconnected|adopted|attributeChanged|formAssociated|formDisabled|formReset|formStateRestore)Callback$/
const describeMember = (type) => aliases.get(type) ?? describe(type)
function members(type) {
  const result = {}
  for (const symbol of type.getProperties()) {
    const declarations = symbol.declarations?.filter(
      (node) =>
        !(node.name && ts.isPrivateIdentifier(node.name)) &&
        !program.isSourceFileDefaultLibrary(node.getSourceFile()) &&
        !program.isSourceFileFromExternalLibrary(node.getSourceFile()) &&
        !(
          ts.getCombinedModifierFlags(node) &
          (ts.ModifierFlags.Private | ts.ModifierFlags.Protected)
        ),
    )
    if (!declarations?.length || lifecycle.test(symbol.name)) continue
    const setter = declarations.find(ts.isSetAccessor)
    const readonly = declarations.some(
      (node) =>
        (ts.isGetAccessor(node) && !setter) ||
        ts.getCombinedModifierFlags(node) & ts.ModifierFlags.Readonly,
    )
    const key =
      (readonly ? 'readonly ' : '') +
      symbol.name +
      (symbol.flags & ts.SymbolFlags.Optional ? '?' : '')
    const read = describeMember(typeOf(symbol))
    // Generic accessors are declared on the base class. Compare their declarations
    // before comparing a concrete read type with an unbound setter type.
    const getter = declarations.find(ts.isGetAccessor)
    const declaredRead =
      getter && checker.getReturnTypeOfSignature(checker.getSignatureFromDeclaration(getter))
    const declaredWrite = setter && checker.getTypeAtLocation(setter.parameters[0])
    const write = declaredWrite && declaredWrite !== declaredRead && describeMember(declaredWrite)
    result[key] = write && write !== read ? read + ' (set ' + write + ')' : read
  }
  return sorted(result)
}

const dom = checker.getDeclaredTypeOfSymbol(
  checker.resolveName('HTMLElementTagNameMap', root, ts.SymbolFlags.Type, false),
)
const react = program.getSourceFile(manifest.exports['./react'].types)
const reactImport = react.statements.find(
  (node) => ts.isImportDeclaration(node) && node.moduleSpecifier.text === 'react',
)
const namespace = getExports(checker.getSymbolAtLocation(reactImport.moduleSpecifier)).find(
  (item) => item.name === 'JSX',
)
const jsx = checker.getDeclaredTypeOfSymbol(
  getExports(namespace).find((item) => item.name === 'IntrinsicElements'),
)
const tags = keys(elements)
for (const [map, expected] of [
  [shared.KencanaElements, keys(core)],
  [shared.KencanaPlusElements, keys(optional)],
  [dom, tags],
  [jsx, tags],
]) {
  assert.deepEqual(
    map
      .getProperties()
      .map((item) => item.name)
      .filter((key) => key.startsWith('kc-'))
      .sort(),
    expected,
  )
}
for (const tag of tags) {
  const type = typeOf(dom.getProperty(tag))
  const map = Object.hasOwn(core, tag) ? shared.KencanaElements : shared.KencanaPlusElements
  assert.ok(type === typeOf(map.getProperty(tag)), tag + ' DOM type')
  const props = typeOf(jsx.getProperty(tag))
  assert.ok(props.getProperty('ref') && props.getProperty('onClick'), tag + ' React defaults')
  elements[tag].members = members(type)
  elements[tag].react = members(props)
}

const types = {}
for (const name of keys(shared)) {
  const type = shared[name]
  if (name === 'KencanaElements' || name === 'KencanaPlusElements') continue
  if (type.isUnion() && type.types.every((option) => option.isStringLiteral()))
    types[name] = type.types.map((option) => option.value).sort()
  else if (type.isClassOrInterface()) types[name] = members(type)
  else types[name] = describe(type, ts.TypeFormatFlags.InTypeAlias)
}
assert.deepEqual(types.KencanaTag, keys(core))
assert.deepEqual(types.KencanaPlusTag, keys(optional))
delete types.KencanaPlusTag
delete types.KencanaTag
assert.deepEqual(types.IconName, keys(api.icons))
assert.deepEqual(types.ExtraIconName, keys(plus.extraIcons))
assert.deepEqual(types.KencanaIconName, [...types.IconName, ...types.ExtraIconName].sort())
assert.deepEqual(types.CollectionName, keys(api.collections))
assert.deepEqual(types.ThemeName, keys(api.palettes))
assert.deepEqual(types.ThemeName, [...api.themeNames].sort())
assert.deepEqual(types.CollectionName, [...api.collectionNames].sort())
const foundations = keys(api.foundations)
const colors = keys(api.palettes[types.ThemeName[0]][types.Mode[0]])
for (const palette of Object.values(api.palettes)) {
  assert.deepEqual(keys(palette), types.Mode)
  for (const mode of Object.values(palette)) assert.deepEqual(keys(mode), colors)
}

const snapshot = { name: manifest.name, exports, types, foundations, colors, elements }
if (args[0] === '--update') {
  const json = await format(JSON.stringify(snapshot), {
    ...(await resolveConfig(file)),
    filepath: file,
  })
  writeFileSync(file, json)
  console.log('Updated ' + file + '. Review the public API diff before committing.')
} else {
  try {
    assert.deepEqual(snapshot, JSON.parse(readFileSync(file, 'utf8')))
    console.log('Public API verified for ' + tags.length + ' custom elements.')
  } catch (error) {
    console.error(error.message)
    console.error(
      'Review the public API change. Update the baseline intentionally with node scripts/check-api.mjs --update.',
    )
    process.exitCode = 1
  }
}
