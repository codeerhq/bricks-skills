import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

test('a piped components schema contains the complete JSON document', () => {
  const skill = new URL('../skills/bricks-element-schemas/', import.meta.url)
  const root = new URL('references/schema-resolved/', skill)
  const command = fileURLToPath(new URL('scripts/get-schema.mjs', skill))
  const expected = readFileSync(new URL('global/components.json', root), 'utf8')
  const result = execFileSync(process.execPath, [
    command, 'global', 'components', '--schema-root', fileURLToPath(root)
  ], { encoding: 'utf8' })

  assert.deepEqual(JSON.parse(result), JSON.parse(expected))
})
