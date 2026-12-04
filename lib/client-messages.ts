import type { AbstractIntlMessages } from 'next-intl'

export function selectClientMessages(messages: AbstractIntlMessages): AbstractIntlMessages {
  const projects = messages.projects
  if (!projects || typeof projects === 'string') return messages

  const clientProjects = { ...projects }
  delete clientProjects.caseStudies

  return { ...messages, projects: clientProjects }
}
