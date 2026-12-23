import type { KencanaPlusTag } from '../../web/plus'
import type { Example } from './collectionExamples'

export const toolExamples = {
  'kc-stat': {
    family: 'Content',
    title: 'Stat',
    purpose: 'Pair a key figure with a short comparison.',
    guide:
      'Include the unit in value and the comparison period in change. Describe the direction in words or with a sign so it remains clear without colour.',
    html: '<kc-stat label="Studio visitors" value="1,284" change="+12% this month" tone="good"></kc-stat>',
    alternative: [
      'Revenue',
      '<kc-stat label="Workshop sales" value="RM 6,840" change="This week"></kc-stat>',
    ],
  },
  'kc-empty-state': {
    family: 'Feedback',
    title: 'Empty state',
    purpose: 'Explain what belongs in an empty view and give readers a next step.',
    guide:
      'Use a short label and a specific description. Put a link or button in the default slot when there is an action to take.',
    html: '<kc-empty-state label="No saved trips" description="Save a route to find it here." icon="perahu"></kc-empty-state>',
    alternative: [
      'No results',
      '<kc-empty-state label="No matches" description="Try a different workshop name." icon="search"></kc-empty-state>',
    ],
  },
  'kc-code-block': {
    family: 'Content',
    title: 'Code block',
    purpose: 'Display a snippet that preserves spacing and can be copied.',
    guide:
      'Set .code to a string of source text. The copy button uses the Clipboard API and selects the text for manual copying when permission is unavailable.',
    html: '<kc-code-block language="HTML"></kc-code-block>',
    properties: { code: '<kc-button icon="wau">Fly</kc-button>' },
    alternative: ['CSS', '<kc-code-block language="CSS"></kc-code-block>'],
    alternativeProperties: {
      code: '.ticket {\n  color: var(--kc-brand);\n  background: var(--kc-tint);\n}',
    },
  },
  'kc-highlight': {
    family: 'Content',
    title: 'Highlight',
    purpose: 'Show where a search term appears in a sentence.',
    guide:
      'Supply plain text and a literal query. Matching ignores case. Clear the query to remove the highlights.',
    html: '<kc-highlight text="Batik blocks for a batik workshop" query="batik"></kc-highlight>',
    alternative: [
      'Place',
      '<kc-highlight text="Tickets to Kuala Terengganu" query="Terengganu"></kc-highlight>',
    ],
  },
} satisfies Partial<Record<KencanaPlusTag, Example>>
