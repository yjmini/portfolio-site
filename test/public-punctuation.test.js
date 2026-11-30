import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, extname } from 'node:path'

const officialNames = /삼성 청년 SW\u00b7AI 아카데미|군 SW\u00b7AI 역량강화 교육/gu
const copyTypes = new Set(['.js', '.jsx', '.css', '.html', '.svg', '.txt'])
function copyFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? copyFiles(path) : copyTypes.has(extname(path)) ? [path] : []
  })
}

test('public copy uses hyphens and reserves middle dots for official names', () => {
  for (const path of ['index.html', ...copyFiles('src'), ...copyFiles('public')]) {
    const copy = readFileSync(path, 'utf8').replace(officialNames, '')
    assert.doesNotMatch(copy, /[\u2014\u00b7]/u, path)
  }
})
