import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import ts from 'typescript'

function load(path, modules = {}) {
  const exports = {}
  const { outputText } = ts.transpileModule(readFileSync(new URL(path, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS },
  })
  new Function('require', 'exports', outputText)((name) => {
    assert.ok(name in modules, `Unexpected dependency: ${name}`)
    return modules[name]
  }, exports)
  return exports
}

const { selectClientMessages } = load('../lib/client-messages.ts')
const { DATA } = load('../data/resume.ts', { '@/components/icons': { Icons: {} } })

for (const locale of ['en', 'ar']) {
  test(`${locale} client messages omit server narratives and preserve every other translation`, () => {
    const messages = JSON.parse(
      readFileSync(new URL(`../messages/${locale}.json`, import.meta.url)),
    )
    const before = JSON.stringify(messages)
    const selected = JSON.parse(JSON.stringify(selectClientMessages(messages)))

    assert.equal(JSON.stringify(messages), before, 'Selection never mutates the server catalog')
    assert.equal('caseStudies' in selected.projects, false)
    assert.ok(Object.keys(messages.projects.caseStudies).length >= 6)
    assert.deepEqual(Object.keys(selected), Object.keys(messages))
    for (const [namespace, value] of Object.entries(messages)) {
      if (namespace !== 'projects') assert.deepEqual(selected[namespace], value)
    }
    assert.deepEqual(
      Object.keys(selected.projects),
      Object.keys(messages.projects).filter((key) => key !== 'caseStudies'),
    )
    for (const [key, value] of Object.entries(messages.projects)) {
      if (key !== 'caseStudies') assert.deepEqual(selected.projects[key], value)
    }

    const keys = ['projects.detail.more', 'projects.viewDetails', 'projects.fewMore']
    for (const project of DATA.projects.cards) {
      keys.push(
        project.titleKey,
        `projects.slugs.${project.id}`,
        `projects.summaries.${project.id}`,
      )
      keys.push(...project.imageAltKeys)
    }
    for (const key of keys) {
      const value = key.split('.').reduce((parent, segment) => parent?.[segment], selected)
      assert.equal(typeof value, 'string', `Client translation remains available: ${key}`)
    }
  })
}

test('catalogs without a project object remain unchanged', () => {
  for (const messages of [{}, { projects: 'Project label' }]) {
    assert.deepEqual(JSON.parse(JSON.stringify(selectClientMessages(messages))), messages)
  }
})
