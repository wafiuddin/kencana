export type ChatDelivery = 'pending' | 'failed' | 'sent'

export interface ChatMessage {
  author: string
  text: string
  /** Already formatted for the reader's locale and time zone. */
  time?: string
  /** The current reader sent this message. */
  own?: boolean
  /** Stable application key used to retry this message. */
  id?: string
  /** The application supplies delivery updates as the transport settles. */
  delivery?: ChatDelivery
}

export type PresenceStatus = 'online' | 'away' | 'busy' | 'offline'

export interface ReactionChange {
  /** A stable key unique within the reaction group. */
  value: string
  count: number
  selected: boolean
}

export interface ReactionItem {
  value: string
  label: string
  emoji: string
  /** Includes the reader's reaction when selected. */
  count: number
  selected?: boolean
}
