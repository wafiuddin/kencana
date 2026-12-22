function positiveInteger(value: number) {
  return Number.isSafeInteger(value) && value > 0 ? value : 1
}

function pageLinks(page: number, end: number) {
  if (end <= 5) return Array.from({ length: end }, (_, i) => i + 1)
  if (page <= 2) return [1, 2, 3, null, end]
  if (page >= end - 1) return [1, null, end - 2, end - 1, end]
  return [1, null, page, null, end]
}

export function pagination(pages: number, value: number) {
  const total = positiveInteger(pages)
  const current = Math.min(total, positiveInteger(value))
  return { current, total, links: pageLinks(current, total) }
}
