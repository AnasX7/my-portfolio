import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import * as React from 'react'
import * as jsx from 'react/jsx-runtime'
import ts from 'typescript'

function mount(enabled, overflow = true) {
  let handler
  let cleanup
  const calls = []
  const area = {
    clientWidth: 734,
    scrollWidth: overflow ? 760 : 734,
    addEventListener(name, listener, options) {
      assert.equal(name, 'wheel')
      assert.equal(options.passive, false)
      handler = listener
    },
    removeEventListener(name, listener) {
      assert.equal(name, 'wheel')
      assert.equal(listener, handler)
      calls.push('cleanup')
    },
  }
  const source = ts.transpileModule(
    readFileSync(
      new URL('../components/home/sections/activity-scroll-area.tsx', import.meta.url),
      'utf8',
    ),
    { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } },
  ).outputText
  const exports = {}
  const modules = {
    react: {
      ...React,
      useRef: () => ({ current: area }),
      useEffect: (effect) => {
        cleanup = effect()
      },
    },
    'react/jsx-runtime': jsx,
    '@/components/smooth-scroll-provider': { useSmoothScroll: () => ({ enabled }) },
  }
  new Function('require', 'exports', 'window', 'getComputedStyle', source)(
    (name) => {
      assert.ok(name in modules)
      return modules[name]
    },
    exports,
    { innerHeight: 1000, scrollBy: (options) => calls.push(options) },
    (element) => {
      assert.equal(element, area)
      return { lineHeight: '24px' }
    },
  )
  const element = exports.ActivityScrollArea({
    label: 'Contribution calendar',
    children: 'server table',
  })
  function wheel(values = {}) {
    const event = {
      deltaX: 1,
      deltaY: 20,
      deltaMode: 0,
      cancelable: true,
      defaultPrevented: false,
      ctrlKey: false,
      shiftKey: false,
      prevented: 0,
      stopped: 0,
      preventDefault() {
        this.prevented++
      },
      stopPropagation() {
        this.stopped++
      },
      ...values,
    }
    handler(event)
    return event
  }
  return { element, calls, wheel, cleanup: () => cleanup() }
}

test('calendar keeps its focusable labeled RTL scroll region and server children', () => {
  const { element, cleanup, calls } = mount(true)
  assert.equal(element.type, 'div')
  assert.equal(element.props.role, 'region')
  assert.equal(element.props['aria-label'], 'Contribution calendar')
  assert.equal(element.props.tabIndex, 0)
  assert.equal(element.props.dir, 'rtl')
  assert.equal(element.props.children, 'server table')
  assert.equal(element.props['data-lenis-prevent'], undefined)
  assert.equal(element.props['data-lenis-prevent-horizontal'], true)
  cleanup()
  assert.deepEqual(calls, ['cleanup'])
})

test('vertical and mostly vertical wheel input stays with Lenis when enabled', () => {
  const { wheel, calls } = mount(true)
  for (const deltaY of [20, -20]) {
    for (const deltaX of [0, 1, -1]) {
      const event = wheel({ deltaX, deltaY })
      assert.equal(event.prevented, 0)
      assert.equal(event.stopped, 0)
    }
  }
  assert.deepEqual(calls, [])
})

test('native mode routes mostly vertical diagonal pixels to the page in either direction', () => {
  const { wheel, calls } = mount(false)
  for (const deltaY of [20, -20]) {
    const event = wheel({ deltaY })
    assert.equal(event.prevented, 1)
    assert.equal(event.stopped, 0)
  }
  assert.deepEqual(calls, [
    { top: 20, behavior: 'instant' },
    { top: -20, behavior: 'instant' },
  ])
})

test('native line and page wheel units are converted to page pixels', () => {
  const { wheel, calls } = mount(false)
  wheel({ deltaMode: 1, deltaY: 2 })
  wheel({ deltaMode: 2, deltaY: -1, deltaX: 0.1 })
  assert.deepEqual(calls, [
    { top: 48, behavior: 'instant' },
    { top: -1000, behavior: 'instant' },
  ])
})

test('native pure vertical, horizontal and tied diagonals retain browser behavior', () => {
  const { wheel, calls } = mount(false)
  for (const values of [{ deltaX: 0 }, { deltaX: 30 }, { deltaX: 20 }, { deltaX: -30 }]) {
    const event = wheel(values)
    assert.equal(event.prevented, 0)
    assert.equal(event.stopped, 0)
  }
  assert.deepEqual(calls, [])
})

test('a calendar that fits retains native diagonal wheel behavior', () => {
  const { wheel, calls } = mount(false, false)
  assert.equal(wheel().prevented, 0)
  assert.deepEqual(calls, [])
})

test('Shift-wheel remains native horizontal input without reaching the page Lenis listener', () => {
  for (const enabled of [true, false]) {
    const { wheel, calls } = mount(enabled)
    for (const cancelable of [true, false]) {
      const event = wheel({ shiftKey: true, deltaX: 0, cancelable })
      assert.equal(event.prevented, 0)
      assert.equal(event.stopped, 1)
    }
    assert.deepEqual(calls, [])
  }
})

test('zoom, already handled and non-cancelable input are not overridden', () => {
  for (const enabled of [true, false]) {
    const { wheel, calls } = mount(enabled)
    for (const values of [{ ctrlKey: true }, { defaultPrevented: true }, { cancelable: false }]) {
      const event = wheel(values)
      assert.equal(event.prevented, 0)
      assert.equal(event.stopped, 0)
    }
    assert.deepEqual(calls, [])
  }
})
