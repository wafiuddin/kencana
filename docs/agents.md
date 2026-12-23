# Use Kencana with an AI coding agent

The [use-kencana skill](https://github.com/wafiuddin/kencana/blob/main/skills/use-kencana/SKILL.md) teaches a coding agent how to use Kencana in your existing app. It covers full and individual registration, framework bindings, scoped theme overrides, layout, form events, overlays, charts, graphs, chat, optional icons and type, trees, tables, starter templates and browser checks. For 1.0 upgrades, use the [migration guide](migration.md) together with the skill from the target package. The [compatibility matrix](compatibility.md) lists the client and server examples tested with the package. The same Markdown file works across tools that support [Agent Skills](https://agentskills.io/). It contains instructions only.

## Install in your app

Run these commands from the project root. The first adds Kencana to the app. The second opens the [Skills CLI](https://github.com/vercel-labs/skills) to install the guide for the agents you choose.

```sh
npm install @kaikid/kencana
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

If your assistant only accepts files or text, attach that Markdown file to the task or paste its contents as project instructions. You can also [open the raw skill](https://raw.githubusercontent.com/wafiuddin/kencana/main/skills/use-kencana/SKILL.md). The skill adds no browser code and requires no API key.

## Try a first prompt

Start a new session in your project so the agent can discover the skill. Ask for a concrete result and how to check it.

> Use the use-kencana skill in this app. Build a workshop sign-up form in Selat with Purnama mode. Require a name, let people choose batik or kite making, and show a confirmation dialog. Keep the existing framework. Test keyboard submission, reset and a phone-width layout.

In Claude Code you can start with `/use-kencana`. In Codex use `$use-kencana`. With other tools, mention the skill by name or use the tool’s skill picker.

## Check the result

- Confirm the agent used the [public Web Components](usage.md) and your installed version. Run `npm ls @kaikid/kencana` from the app to see the version.
- Check that the elements are registered once in the browser and the CSS loads. The full stylesheet includes the fonts.
- For [new palettes](themes.md), check the installed `themeNames` from `@kaikid/kencana/tokens`. If Suar is available, switch from Suria to Purnama. The primary button should change from blue to yellow, with dark text on the yellow background.
- Try the form with a keyboard. Check what is submitted and whether the dialog returns focus when it closes. Compare the palette in the [playground](https://wafiuddin.github.io/kencana/?theme=selat&mode=purnama#themes).
- For a [visit form](usage.md#plan-a-visit), check that the installed package includes the four new controls. Read all selected IDs with `FormData.getAll()`, distinguish a blank quantity from zero and check both dates and the local time after reset.
- Try the [year grid](usage.md#choose-a-date), typed dates and [time selection](usage.md#choose-a-time). Check that Escape closes just the calendar in a drawer and that skeletons stay still with reduced motion.
- When building with the [expanded catalogue](usage.md#explore-the-playground), verify the installed `tagNames` first. Try the [kit example](usage.md#assemble-a-workshop-kit) with an empty selection, move supplies by keyboard, then check the submitted IDs and reset.
- For an app that needs charts or chat, check the installed package for `./plus` and [the optional component guide](plus.md). Provide sample data and specify how the app should deliver messages. The gallery’s extra icons and Dancing Script also need opt-in setup.
- If your agent cannot find the skill, check the folder name, exact filename `SKILL.md`, and the folder your agent opened. The package installation alone does not configure the agent.
