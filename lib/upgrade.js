// Upgrade databases from the first release without resetting existing work.
const retired = new Set([
  'static-content-systems',
  'designing-interfaces-around-rag',
  'writing-while-building',
])
export function upgrade(old, seed) {
  const projects = [...old.projects]
  const additions = []
  for (const project of seed.projects) {
    const repo = project.links.find((l) => l.label === 'GitHub')?.url
    const index = projects.findIndex(
      (p) => p.title === project.title || (repo && p.links.some((l) => l.url === repo)),
    )
    if (index === -1) {
      // Do not bring back a deliberately removed project from the original three.
      if (!['rag-chatbot', 'nl-sql', 'prompt-generator'].includes(repo?.split('/').pop()))
        additions.push(project)
    } else {
      projects[index] = { ...project, ...projects[index] }
    }
  }
  return {
    ...old,
    projects: [...additions, ...projects],
    posts: old.posts.filter((p) => !retired.has(p.slug)),
    externalArticles: old.externalArticles ?? seed.externalArticles,
    publications: old.publications ?? seed.publications,
  }
}
