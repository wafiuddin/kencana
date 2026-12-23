import type { KencanaPlusTag } from '../../web/plus'
import type { Example } from './collectionExamples'

export const chatExamples = {
  'kc-chat': {
    family: 'Chat',
    title: 'Chat',
    purpose: 'Read a conversation and send a reply without losing your place.',
    guide:
      'Assign the history to .messages. Listen for kc-send and append the text from event.detail. Your app handles delivery. This example keeps replies on the page.',
    html: '<kc-chat label="Batik workshop" input-label="Reply to Ayu" typing typing-label="Ayu is typing…"></kc-chat>',
    properties: {
      messages: [
        { author: 'Ayu', text: 'Which block should I bring?', time: '08:35' },
        { author: 'You', text: 'The hibiscus, please!', time: '08:37', own: true },
        { author: 'Ayu', text: 'Can you bring the cloth?', time: '08:38' },
      ],
    },
    alternative: [
      'Empty',
      '<kc-chat label="New conversation" empty-label="Send a message to start the conversation." input-label="First message"></kc-chat>',
    ],
    alternativeProperties: { messages: [] },
    event: 'kc-send',
  },
  'kc-chat-message': {
    family: 'Chat',
    title: 'Chat message',
    purpose: 'Pair a message with its sender and an optional time.',
    guide:
      'Set author and text or place the message between the tags. Format time for your reader. Use own to align their messages on the opposite side.',
    html: '<kc-chat-message author="Ayu" time="08:38" text="Can you bring the cloth?"></kc-chat-message>',
    alternative: [
      'Your reply',
      '<kc-chat-message author="You" time="08:39" own>I’ll bring two metres of cotton.</kc-chat-message>',
    ],
  },
  'kc-chat-composer': {
    family: 'Chat',
    title: 'Chat composer',
    purpose: 'Write a reply in a standalone message field.',
    guide:
      'Press Enter to send or Shift+Enter for a new line. Read kc-input for edits and kc-send for trimmed text. Call preventDefault() during kc-send to keep the draft.',
    html: '<kc-chat-composer label="Message" placeholder="Reply to Ayu…"></kc-chat-composer>',
    alternative: [
      'Saved draft',
      '<kc-chat-composer label="Message" send-label="Send reply" value="I’ll bring two metres of cotton."></kc-chat-composer>',
    ],
    event: 'kc-send',
  },
  'kc-typing-indicator': {
    family: 'Chat',
    title: 'Typing indicator',
    purpose: 'Let readers know who is writing a reply.',
    guide:
      'Identify the writer in label. Show the indicator while a reply is being written and hide it when typing stops.',
    html: '<kc-typing-indicator label="Ayu is typing…"></kc-typing-indicator>',
    alternative: [
      'Group',
      '<kc-typing-indicator label="Ayu and Mei are typing…"></kc-typing-indicator>',
    ],
  },
  'kc-presence': {
    family: 'Chat',
    title: 'Presence',
    purpose: 'Show availability with a coloured petal and a visible description.',
    guide:
      'Set status to online, away, busy or offline. Use label to include a name or explain when someone will return.',
    html: '<kc-presence status="online" label="Ayu is online"></kc-presence>',
    alternative: [
      'Away',
      '<kc-presence status="away" label="Ayu is away until noon"></kc-presence>',
    ],
  },
  'kc-reactions': {
    family: 'Chat',
    title: 'Reactions',
    purpose: 'Respond to a message with an emoji or remove a previous reaction.',
    guide:
      'Set .items to reactions with a unique value, accessible label, emoji and count. Include your reaction in the count when selected. Read kc-change for the updated value, selection and count.',
    html: '<kc-reactions label="Message reactions"></kc-reactions>',
    properties: {
      items: [
        { value: 'like', label: 'Like', emoji: '👍', count: 3 },
        { value: 'thanks', label: 'Thanks', emoji: '🙏', count: 2, selected: true },
        { value: 'love', label: 'Love', emoji: '❤️', count: 1 },
      ],
    },
    alternative: [
      'Read only',
      '<kc-reactions label="Message reactions" disabled></kc-reactions>',
    ],
    event: 'kc-change',
  },
} satisfies Partial<Record<KencanaPlusTag, Example>>
