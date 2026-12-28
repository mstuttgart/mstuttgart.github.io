const entries = import.meta.glob('./projects/*.md', { eager: true })
export const projects = Object.entries(entries).map(([file, entry]) => ({
  ...entry.frontmatter,
  slug: file.split('/').pop().slice(0,-3),
  Content: entry.Content
})).sort((a,b) => a.order - b.order)
