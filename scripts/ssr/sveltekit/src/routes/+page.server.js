import { env } from 'node:process'

export function load() {
  return { venue: fetch(env.WORKSHOP_VENUE_URL).then((response) => response.text()) }
}
