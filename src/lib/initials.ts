export function initials(name: string) {
  return name
    .replace(/^(Mr|Mrs|Ms|Dr|Mohd)\.\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}
