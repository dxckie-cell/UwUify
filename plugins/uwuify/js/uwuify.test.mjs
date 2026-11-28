// Run with: node --experimental-strip-types js/uwuify.test.mjs
import assert from 'node:assert/strict'
import { uwuify } from './uwuify.ts'

const first = () => 0
assert.equal(uwuify('Hello world, really nice!', first), 'Hewwo wowwd, weawwy nyice (・`ω´・)')
assert.equal(uwuify('I love it', first), 'I wuv it')
assert.equal(uwuify('see https://example.com/real <@123> :lol: `code l`', first), 'see https://example.com/real <@123> :lol: `code l`')
console.log('ok')
