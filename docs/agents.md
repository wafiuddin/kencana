# Use Kencana with an AI coding agent

The [use-kencana skill](https://github.com/wafiuddin/kencana/blob/main/skills/use-kencana/SKILL.md) teaches a coding agent how to use Kencana in your existing app. It covers registration, framework bindings, themes, layout, forms, overlays, trees, tables, starter templates and browser checks. The 1.2.0 guide adds bilingual controls, server-driven tables, optional title fonts and palettes, chart comparisons and chat retries.

For upgrades, review the [1.2.0 release notes](releases/v1.2.0.md) and use the skill from the target package. If you are moving from an earlier version, follow the [migration guide](migration.md) for each version crossed. The [compatibility matrix](compatibility.md) lists the client and server examples tested with the package. The same Markdown file works across tools that support [Agent Skills](https://agentskills.io/). It contains instructions only.

## Install in your app

Run these commands from the project root. The first installs Kencana 1.2.0. If the app already uses Kencana, check `npm ls @kaikid/kencana` first and keep the existing version unless you plan to upgrade. The second command opens the [Skills CLI](https://github.com/vercel-labs/skills) to install the guide for the agents you choose.

```sh
npm install @kaikid/kencana@1.2.0
npx skills add wafiuddin/kencana --skill use-kencana
```

For a specific agent, append the option in the table to the second command. Use the project folder shown if you prefer copying the file yourself.

| Agent          | CLI option          | Project file                          |
| -------------- | ------------------- | ------------------------------------- |
| Claude Code    | `-a claude-code`    | `.claude/skills/use-kencana/SKILL.md` |
| Cursor         | `-a cursor`         | `.agents/skills/use-kencana/SKILL.md` |
| GitHub Copilot | `-a github-copilot` | `.agents/skills/use-kencana/SKILL.md` |
| Codex          | `-a codex`          | `.agents/skills/use-kencana/SKILL.md` |

The CLI can share a single installation between tools. For example, to install for all four in one project, run the following command instead of the interactive one.

```sh
npx skills add wafiuddin/kencana --skill use-kencana -a claude-code cursor github-copilot codex
```

### Use the copy that matches your package

The GitHub command follows the repository’s default branch. Starting with version 0.1.1, the npm package also includes the skill. To stay on your installed version or skip the external installer, copy `node_modules/@kaikid/kencana/skills/use-kencana/SKILL.md` into the project location above. Create the directory first. Review any existing copy before replacing it. Refresh the copy when you upgrade Kencana.

If your assistant only accepts files or text, attach that Markdown file to the task or paste its contents as project instructions. You can also open the tagged skill for [1.2.0](https://raw.githubusercontent.com/wafiuddin/kencana/v1.2.0/skills/use-kencana/SKILL.md) or [1.1.0](https://raw.githubusercontent.com/wafiuddin/kencana/v1.1.0/skills/use-kencana/SKILL.md). The skill adds no browser code and requires no API key.

## Try a first prompt

Start a new session in your project so the agent can discover the skill. Ask for a concrete result and how to check it.

> Use the use-kencana skill in this app. Build a workshop sign-up form in Selat with Purnama mode. Require a name, let people choose batik or kite making, and show a confirmation dialog. Keep the existing framework. Test keyboard submission, reset and a phone-width layout.

In Claude Code you can start with `/use-kencana`. In Codex use `$use-kencana`. With other tools, mention the skill by name or use the tool’s skill picker.

## Try the 1.2.0 examples

Open the [workshop examples](https://wafiuddin.github.io/kencana/#examples) to try these interactions. The dashboard and chat simulate requests in the browser. Tell the agent how to connect your own services. If your app still uses 1.1.0, keep its existing APIs and check the [1.1.0 release notes](releases/v1.1.0.md) before choosing features.

| Task                                                                                                  | What to ask the agent to verify                                                                                             |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [Bilingual booking](languages.md)                                                                     | Switch between English and Bahasa Melayu without losing edits, selected IDs or focus. Try the Jawi layout at phone width.   |
| [Server-driven table](usage.md#present-data)                                                          | Use `server`, return two requests out of order and preserve selections across retries and page changes.                     |
| [Title fonts](themes.md#load-title-fonts-separately) and [Kebun](themes.md#optional-kebun-collection) | Check font requests for Rumi alone and alongside Jawi. Apply the optional palettes on plain wrappers and test nested modes. |
| [Theme project](theme-projects.md)                                                                    | Save and reimport both modes, reject a malformed draft and check that the scoped CSS leaves a sibling unchanged.            |
| [Line comparisons](plus.md#compare-live-readings) and [chat retries](plus.md#retry-a-failed-message)  | Toggle lines by keyboard and inspect missing readings. Retry a failed message with the same ID and keep newer edits.        |

## Check the result

- Confirm the agent used the [public Web Components](usage.md) and your installed version. Run `npm ls @kaikid/kencana` from the app to see the version.
- Check that the elements are registered once in the browser and the CSS loads. The full stylesheet includes four typefaces. From 1.1.0, Dancing Script requires a separate `@kaikid/kencana/css/cursive.css` import.
- In a [Vue 3 and Vite app](compatibility.md#client-applications), run strict `vue-tsc` and check option replacement, `kc-change`, form submission and reset against the public Web Components.
- For [core palettes](themes.md), check the installed `themeNames` from `@kaikid/kencana/tokens`. If Suar is available, switch from Suria to Purnama. The primary button should change from blue to yellow, with dark text on the yellow background. For Ros, Melur or Pudina in 1.2.0, load `@kaikid/kencana/css/kebun.css` after Kencana’s styles and put `data-kc-theme` and `data-kc-mode` on a plain wrapper.
- Try the form with a keyboard. Check what is submitted and whether the dialog returns focus when it closes. Compare the palette in the [playground](https://wafiuddin.github.io/kencana/?theme=selat&mode=purnama#themes).
- For the [1.1.0 visit form](usage.md#plan-a-visit), read all selected IDs with `FormData.getAll()`, distinguish a blank quantity from zero and check both dates and the local time after reset.
- Try the [year grid](usage.md#choose-a-date), typed dates and [time selection](usage.md#choose-a-time). Check that Escape closes just the calendar in a drawer and that skeletons stay still with reduced motion.
- When building with the [expanded catalogue](usage.md#explore-the-playground), verify the installed `tagNames` first. Try the [kit example](usage.md#assemble-a-workshop-kit) with an empty selection, move supplies by keyboard, then check the submitted IDs and reset.
- From 1.1.0, check `plusTagNames` in `@kaikid/kencana/plus` for [optional elements](plus.md). Try selecting a node in the [graph](https://wafiuddin.github.io/kencana/#components/kc-graph) or sending a [chat reply](https://wafiuddin.github.io/kencana/?theme=pelita#components/kc-chat). The example keeps replies on the page. Tell the agent how your app should deliver and store messages.
- To use the [extra icons](plus.md#add-more-icons), call `defineExtraIcons()` before registering controls that use them. Full registration with `defineKencanaPlus()` already includes those icons.
- If your agent cannot find the skill, check the folder name, exact filename `SKILL.md`, and the folder your agent opened. The package installation alone does not configure the agent.
