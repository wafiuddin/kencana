import { afterEach, beforeAll, expect, it } from 'vitest'
import { defineKencana } from '../web/index'
beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

function frame(tag: keyof HTMLElementTagNameMap) {
  const host = document.createElement(tag)
  document.body.append(host)
  const root = host.shadowRoot!.querySelector('div')!
  return { host, root }
}

it('keeps slotted children in the same order as spacing and direction change', () => {
  const { host, root } = frame('kc-stack')
  const button = document.createElement('button')
  host.append(button)
  button.focus()
  host.setAttribute('direction', 'row')
  host.setAttribute('gap', 'none')
  host.setAttribute('align', 'center')
  host.toggleAttribute('wrap', true)
  expect(root.style.flexDirection).toBe('row')
  expect(root.style.gap).toBe('0px')
  expect(root.style.alignItems).toBe('center')
  expect(root.style.flexWrap).toBe('wrap')
  expect(document.activeElement).toBe(button)
  expect(root.querySelector('slot')?.assignedElements()).toEqual([button])
})

it.each(['kc-grid', 'kc-masonry', 'kc-image-list'] as const)(
  'uses safe column limits for %s',
  (tag) => {
    const { host, root } = frame(tag)
    host.setAttribute('columns', '2')
    host.setAttribute('min-width', '102')
    expect(root.style.getPropertyValue('--kc-cols')).toBe('2')
    expect(root.style.getPropertyValue('--kc-cell')).toBe('102px')
    host.setAttribute('columns', '0')
    host.setAttribute('min-width', '-3px')
    expect(root.style.getPropertyValue('--kc-cols')).toBe('3')
    expect(root.style.getPropertyValue('--kc-cell')).toBe('160px')
  },
)

it('names the image collection and keeps source image alternatives', () => {
  const { host, root } = frame('kc-image-list')
  const image = new Image()
  image.alt = 'Batik cloth'
  host.append(image)
  host.setAttribute('label', 'Exhibition')
  host.setAttribute('ratio', 'portrait')
  expect(root.getAttribute('aria-label')).toBe('Exhibition')
  expect(root.style.getPropertyValue('--kc-ratio')).toBe('3 / 4')
  expect(image.alt).toBe('Batik cloth')
})

it('distinguishes flat, tinted and raised surfaces within a bounded container', () => {
  const paper = frame('kc-paper')
  const box = frame('kc-box')
  const container = frame('kc-container')
  paper.host.toggleAttribute('raised', true)
  box.host.setAttribute('surface', 'tint')
  container.host.setAttribute('size', 'sm')
  container.host.setAttribute('gutter', 'none')
  expect(paper.root.classList.contains('kc-paper--raised')).toBe(true)
  expect(box.root.classList.contains('kc-box--tint')).toBe(true)
  expect(container.root.style.maxWidth).toBe('40rem')
  expect(container.root.style.paddingInline).toBe('0px')
})
