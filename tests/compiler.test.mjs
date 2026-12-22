import assert from 'node:assert/strict'
import test from 'node:test'

import { compileToRenderFunction } from '../src/compiler/index.js'

// The parser expects the browser's global parent when creating a root node.
globalThis.parent = globalThis
const context = {
  _c: (tag, attrs, ...children) => ({ tag, attrs, children }),
  _s: String,
  _v: text => text
}

test('compiles nested elements, attributes and inline styles', () => {
  const render = compileToRenderFunction('<div id="app"><b style="color:red">Hello</b><i>42</i></div>')
  assert.deepEqual(render.call(context), {
    tag: 'div', attrs: { id: 'app' }, children: [
      { tag: 'b', attrs: { style: { color: 'red' } }, children: ['Hello'] },
      { tag: 'i', attrs: undefined, children: ['42'] }
    ]
  })
})

test('one compiled template renders fresh values for each call', () => {
  const render = compileToRenderFunction('<p>{{name}}: {{ count + 1 }}!</p>')
  assert.deepEqual(render.call({ ...context, name: 'A', count: 0 }).children, ['A: 1!'])
  assert.deepEqual(render.call({ ...context, name: 'B', count: 9 }).children, ['B: 10!'])
})
