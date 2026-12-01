import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

test('submission route includes both new case pairs, local evidence and consecutive footers', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' })
  try {
    const { default: PrintPortfolio } = await server.ssrLoadModule('/src/PrintPortfolio.jsx')
    const html = renderToStaticMarkup(createElement(PrintPortfolio))
    // Isolate each sheet including its footer, not React's image preload hints.
    const sheets = html.match(/<section class="portfolio-sheet [\s\S]*?<\/footer><\/section>/gu) ?? []
    assert.equal(sheets.length, 14)
    assert.doesNotMatch(sheets.join(' '), /시스템 흐름|그림\s*「|역량\s*테스트\s*A형|Competency A/u)
    assert.doesNotMatch(sheets[0], /핵심 강점|profile-intro/u)
    assert.match(sheets[0], /class="opening-portrait"[\s\S]*?<address[\s\S]*?mailto:[\s\S]*?github\.com[\s\S]*?#\/projects[\s\S]*?<\/address>[\s\S]*?학력 및 연구 경험/u)
    assert.match(sheets[8], /어린이집 교사 보조 로봇/u)
    assert.doesNotMatch(sheets[1], /React|TypeScript/i)
    assert.match(sheets[1], /<h3>Isaac Lab<\/h3>[\s\S]*?<\/article><article>[\s\S]*?<h3>PyTorch<\/h3>/u)
    assert.match(sheets[3], /500~599회 평균 \+202\.96/u)
    assert.match(sheets[5], /0\.3초에서 안전 관리기와 같은 5초/u)
    assert.match(sheets[5], /생성한 지 300 ms가 넘은 명령/u)
    assert.doesNotMatch(sheets.join(' '), /유치원 교사|다음에는/u)
    for (const pair of [2, 4, 6, 8, 10]) assert.match(sheets[pair], /data-architecture=/u)
    for (const [idx, evidence] of [[5,'301 ms'],[9,'-0.1422 m/s'],[11,'1, 3, 2']]) assert.ok(sheets[idx].includes(evidence) || sheets[idx - 1].includes(evidence))
    sheets.forEach((sheet, i) => {
      assert.ok(sheet.includes(`data-page="${i + 1}"`))
      assert.ok(sheet.includes(`${String(i + 1).padStart(2, '0')} / 14`))
    })
    for (const [offset, title] of [[8, 'KinderBot'], [10, 'CADFlow']]) {
      const [overview, cases] = sheets.slice(offset, offset + 2)
      assert.ok(overview.includes(title) && cases.includes(title))
      assert.ok(overview.includes('내가 구현한 기능') && cases.includes('문제 해결과 회고'))
      assert.doesNotMatch(overview + cases, /<a\b|(?:github|gitlab)\./iu)
      const images = [...overview.matchAll(/<img src="([^"]+)" alt="([^"]+)"/gu)]
      assert.ok(images.length > 0, `${title}: no evidence`)
      for (const [, src, alt] of images) {
        const local = src.replace(/^(?:\.\/|\/)/u, '')
        assert.match(local, /^assets\/[\w./-]+$/u)
        assert.ok(!local.includes('..') && existsSync(new URL(`../public/${local}`, import.meta.url)), local)
        assert.ok(alt.trim())
      }
    }
    assert.match(sheets[12], /supporting-sheet/u)
    assert.match(sheets[13], /research-extras-sheet/u)
  } finally {
    await server.close()
  }
})