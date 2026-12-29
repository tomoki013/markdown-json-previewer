import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { spawnSync } from 'node:child_process'

const markup = fs.readFileSync('index.html', 'utf8')
test('html', () => {
  assert.match(markup, /<!doctype html>/i)
  assert.match(markup, /<title>[^<]+<\/title>/i)
})

test('preview tabs and inline JavaScript syntax', () => {
  for (const id of ['mdTab', 'jsonTab', 'input', 'preview']) {
    assert.ok(markup.includes('id="'+id+'"'), id)
  }
  const blocks = [...markup.matchAll(/<script>([\s\S]*?)<\/script>/gi)]
  assert.ok(blocks.length > 0)
  for (const [, code] of blocks) {
    const p = spawnSync(process.execPath, ['--check','-'], {input:code, encoding:'utf8'})
    assert.equal(p.status, 0, p.stderr)
  }
})
