import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import Callout from '../components/Callout.jsx'
import Checkpoint from '../components/Checkpoint.jsx'
import { routes } from '../routes.js'

// 「?raw」を付けて import すると、ファイルの中身を文字列として読み込める（Vite の機能）
import dockerfileSrc from '../../Dockerfile?raw'
import composeSrc from '../../docker-compose.yml?raw'
import packageSrc from '../../package.json?raw'
import viteSrc from '../../vite.config.js?raw'
import indexHtmlSrc from '../../index.html?raw'
import mainSrc from '../main.jsx?raw'
import appSrc from '../App.jsx?raw'
import routesSrc from '../routes.js?raw'
import pageHeaderSrc from '../components/PageHeader.jsx?raw'
import calloutSrc from '../components/Callout.jsx?raw'
import step1Src from '../workshop/Step1Hello.jsx?raw'
import globalCssSrc from '../styles/global.css?raw'

const TOUCH = {
  often: { label: 'よく触る', cls: 'touch--often' },
  sometimes: { label: 'たまに触る', cls: 'touch--sometimes' },
  never: { label: '基本触らない', cls: 'touch--never' },
}

const TREE = {
  id: 'root', name: 'frontend-study', kind: 'dir', tag: 'プロジェクト', touch: 'sometimes',
  desc: 'プロジェクト全体のフォルダ。「設定ファイル」は直下に、「画面のコード」は src/ にまとめるのが一般的なお作法です。',
  children: [
    { id: 'dockerfile', name: 'Dockerfile', kind: 'file', tag: 'Docker', touch: 'never', src: dockerfileSrc,
      desc: 'コンテナの「設計図」。どんな OS・どの Node.js を使い、どのコマンドで起動するかを書きます。料理でいう「レシピ」。' },
    { id: 'compose', name: 'docker-compose.yml', kind: 'file', tag: 'Docker', touch: 'never', src: composeSrc,
      desc: 'コンテナの「起動のしかた」。ポートをつなぐ設定や、PCのフォルダを共有する設定（volumes）が書いてあります。docker compose up はこのファイルを読みます。' },
    { id: 'package', name: 'package.json', kind: 'file', tag: '設定', touch: 'sometimes', src: packageSrc,
      desc: 'プロジェクトの「名刺」兼「買い物リスト」。使っているライブラリ（React, Vite）と、npm run dev などのコマンドが登録されています。' },
    { id: 'lock', name: 'package-lock.json', kind: 'file', tag: '自動生成', touch: 'never',
      desc: 'インストールしたライブラリの正確なバージョンを記録したもの。npm が自動で書くので、手で編集しません。チーム全員が同じバージョンを使うために必要です。' },
    { id: 'vite', name: 'vite.config.js', kind: 'file', tag: '設定', touch: 'never', src: viteSrc,
      desc: 'Vite（開発サーバー）の設定。React を使う宣言や、Docker から接続するためのポート設定などが書いてあります。' },
    { id: 'indexhtml', name: 'index.html', kind: 'file', tag: '入口', touch: 'sometimes', src: indexHtmlSrc, entry: 1,
      desc: 'ブラウザが最初に受け取る唯一の HTML。中身はほぼ空っぽで、<div id="root"> と main.jsx を読み込む <script> があるだけ。残りは全部 React が描きます。' },
    { id: 'nm', name: 'node_modules/', kind: 'dir', tag: '自動生成', touch: 'never',
      desc: 'npm install でダウンロードされたライブラリの置き場。数万ファイルある巨大フォルダです。中身は絶対に手で触らず、消えても npm install で復活します。' },
    {
      id: 'src', name: 'src/', kind: 'dir', tag: 'ソース', touch: 'often',
      desc: '★ あなたが主に触るのはここ！ 画面を作るためのコード（source）がすべて入っています。',
      children: [
        { id: 'main', name: 'main.jsx', kind: 'file', tag: '入口', touch: 'never', src: mainSrc, entry: 2,
          desc: 'JavaScript の入口。index.html の <div id="root"> を見つけて、そこに <App /> を描画するだけの短いファイル。最初に一度書いたらほぼ触りません。' },
        { id: 'app', name: 'App.jsx', kind: 'file', tag: 'ルート部品', touch: 'sometimes', src: appSrc, entry: 3,
          desc: 'アプリ全体の「いちばん外側」のコンポーネント。サイドバーとページ本体を並べ、URL に応じてどのページを出すか決めています。' },
        { id: 'routes', name: 'routes.js', kind: 'file', tag: '設定', touch: 'sometimes', src: routesSrc, entry: 4,
          desc: 'ページの一覧表。ページを増やしたいときはここに1行足すだけ。データと見た目を分けておくと、変更がラクになります。' },
        {
          id: 'pages', name: 'pages/', kind: 'dir', tag: '画面', touch: 'often', entry: 5,
          desc: '1ページ＝1ファイル。「はじめに」「用語集」など、サイドバーの各ページがここに入っています。',
          children: [
            { id: 'p-home', name: 'Home.jsx', kind: 'file', tag: '画面', touch: 'often', desc: 'トップページ。タイピング風アニメーションやロードマップがあります。' },
            { id: 'p-how', name: 'HowItWorks.jsx', kind: 'file', tag: '画面', touch: 'often', desc: 'Webの仕組みページ。' },
            { id: 'p-structure', name: 'Structure.jsx', kind: 'file', tag: '画面', touch: 'often', desc: 'いま見ているこのページ！ ファイルの中身は ?raw で読み込んでいます。' },
            { id: 'p-etc', name: '…ほか', kind: 'file', tag: '画面', touch: 'often', desc: 'Anatomy.jsx / Concepts.jsx / Workshop.jsx / Glossary.jsx' },
          ],
        },
        {
          id: 'components', name: 'components/', kind: 'dir', tag: '部品', touch: 'often', entry: 6,
          desc: '複数のページで使い回す「部品」の置き場。見出し・コード表示・注意書きなど。部品化しておけば、直すときも1か所で済みます。',
          children: [
            { id: 'c-header', name: 'PageHeader.jsx', kind: 'file', tag: '部品', touch: 'often', src: pageHeaderSrc,
              desc: '各ページ上部の大きな見出しを表示する部品。とても短いので、最初に読むのにおすすめ。' },
            { id: 'c-callout', name: 'Callout.jsx', kind: 'file', tag: '部品', touch: 'often', src: calloutSrc,
              desc: '「💡ポイント」「⚠️注意」の囲みを表示する部品。' },
            { id: 'c-etc', name: '…ほか', kind: 'file', tag: '部品', touch: 'sometimes', desc: 'CodeBlock.jsx（コード表示）、Sidebar.jsx、PageNav.jsx、ErrorBoundary.jsx' },
          ],
        },
        {
          id: 'workshop', name: 'workshop/', kind: 'dir', tag: 'ハンズオン', touch: 'often',
          desc: '🛠 ハンズオンで編集するファイル。壊しても大丈夫なように、教材本体とは分けてあります。',
          children: [
            { id: 'w-1', name: 'Step1Hello.jsx', kind: 'file', tag: 'ハンズオン', touch: 'often', src: step1Src, desc: 'ミッション1のファイル。' },
            { id: 'w-etc', name: '…Step2〜4', kind: 'file', tag: 'ハンズオン', touch: 'often', desc: '変数・カウンター・CSS のミッション。' },
          ],
        },
        {
          id: 'styles', name: 'styles/', kind: 'dir', tag: 'スタイル', touch: 'sometimes',
          desc: '見た目（CSS）をまとめたフォルダ。',
          children: [
            { id: 's-global', name: 'global.css', kind: 'file', tag: 'スタイル', touch: 'sometimes', src: globalCssSrc, truncate: 45,
              desc: 'アプリ全体の CSS。冒頭の :root で色やフォントを「変数」として定義しているので、ここを変えるとアプリ全体の色が変わります。' },
          ],
        },
        { id: 'lib', name: 'lib/', kind: 'dir', tag: '道具', touch: 'never',
          desc: '画面に直接関係しない「便利関数」置き場。ここではコードに色を付ける処理（highlight.js）があります。' },
      ],
    },
  ],
}

function flatten(node, acc = {}) {
  acc[node.id] = node
  node.children?.forEach((c) => flatten(c, acc))
  return acc
}
const NODES = flatten(TREE)
const ENTRY_CHAIN = Object.values(NODES).filter((n) => n.entry).sort((a, b) => a.entry - b.entry)

function TreeNode({ node, depth, selected, onSelect, openDirs, toggleDir }) {
  const isDir = node.kind === 'dir'
  const isOpen = openDirs.has(node.id)
  return (
    <li>
      <button
        className={`tree__row ${selected === node.id ? 'is-selected' : ''}`}
        style={{ paddingLeft: 12 + depth * 18 }}
        onClick={() => { onSelect(node.id); if (isDir) toggleDir(node.id) }}
      >
        <span className="tree__caret">{isDir ? (isOpen ? '▾' : '▸') : ''}</span>
        <span className="tree__icon">{isDir ? (isOpen ? '📂' : '📁') : fileIcon(node.name)}</span>
        <span className="tree__name">{node.name}</span>
        <span className={`touch-dot ${TOUCH[node.touch].cls}`} title={TOUCH[node.touch].label} />
      </button>
      {isDir && isOpen && node.children && (
        <ul>
          {node.children.map((c) => (
            <TreeNode key={c.id} node={c} depth={depth + 1} selected={selected}
              onSelect={onSelect} openDirs={openDirs} toggleDir={toggleDir} />
          ))}
        </ul>
      )}
    </li>
  )
}

function fileIcon(name) {
  if (name.endsWith('.jsx')) return '⚛️'
  if (name.endsWith('.css')) return '🎨'
  if (name.endsWith('.json')) return '📋'
  if (name.endsWith('.html')) return '🌐'
  if (name.endsWith('.yml') || name === 'Dockerfile') return '🐳'
  if (name.endsWith('.js')) return '🟨'
  return '📄'
}

/* ───────────── チェックポイント ───────────── */
const ORIGINAL_LABELS = ['はじめに', 'Webが映る仕組み', 'フォルダ構成を探検', 'コンポーネント解剖', 'Reactの基本ワザ', 'ハンズオン', '用語集']
const ORIGINAL_ACCENT = '#8b6cff'

// CSS 変数の今の値を読む（CSS は React を通らずに更新されるので、定期的に確認する）
function useCssVar(name) {
  const read = () => getComputedStyle(document.documentElement).getPropertyValue(name).trim().toLowerCase()
  const [value, setValue] = useState(read)
  useEffect(() => {
    const t = setInterval(() => setValue(read()), 700)
    return () => clearInterval(t)
  }, [])
  return value
}

function StructureCheckpoint() {
  const accent = useCssVar('--violet')
  const labelChanged = routes.some((r, i) => ORIGINAL_LABELS[i] && r.label !== ORIGINAL_LABELS[i])
  return (
    <Checkpoint
      id="/structure"
      title="ファイルを探して、アプリ自体を書き換えよう"
      lead="上の「迷ったらこう考えよう」をヒントに、エディタで目的のファイルを探して編集・保存してください。"
      tasks={[
        { label: <><code>src/routes.js</code> を開いて、どれか1つの <code>label</code> を書き換える（サイドバーの文字が変わります）</>, done: labelChanged },
        { label: <><code>src/styles/global.css</code> の <code>--violet</code> を好きな色に変える（アプリ全体の色が変わります）</>, done: accent !== '' && accent !== ORIGINAL_ACCENT },
      ]}
    >
      <div className="cp-status-row">
        <div className="cp-status">
          <small>サイドバーの項目名</small>
          <b>{routes.map((r) => r.label).join(' / ')}</b>
        </div>
        <div className="cp-status">
          <small>いまの --violet</small>
          <b><i className="cp-swatch" style={{ background: 'var(--violet)' }} />{accent}</b>
        </div>
      </div>
    </Checkpoint>
  )
}

export default function Structure() {
  const [selected, setSelected] = useState('src')
  const [openDirs, setOpenDirs] = useState(new Set(['root', 'src', 'components']))
  const node = NODES[selected]

  const toggleDir = (id) => {
    const next = new Set(openDirs)
    next.has(id) ? next.delete(id) : next.add(id)
    setOpenDirs(next)
  }

  const showSrc = node.src
    ? node.truncate
      ? node.src.split('\n').slice(0, node.truncate).join('\n') + '\n/* … 続きはファイルを開いて見てみよう … */'
      : node.src
    : null

  return (
    <div>
      <PageHeader
        num="02"
        eyebrow="Project Structure"
        title="フォルダ構成を探検しよう"
        lead="このアプリ自身のファイル構成です。ファイルをクリックすると、役割と「実際の中身」が表示されます。ファイルが多くて怖そうに見えても、普段触るのは src/ の中だけ！"
      />

      <section className="section">
        <div className="explorer">
          <div className="explorer__tree card">
            <div className="explorer__legend">
              {Object.entries(TOUCH).map(([k, v]) => (
                <span key={k}><i className={`touch-dot ${v.cls}`} />{v.label}</span>
              ))}
            </div>
            <ul className="tree">
              <TreeNode node={TREE} depth={0} selected={selected} onSelect={setSelected}
                openDirs={openDirs} toggleDir={toggleDir} />
            </ul>
          </div>

          <div className="explorer__detail" key={selected}>
            <div className="card detail-card">
              <div className="detail-card__head">
                <span className="detail-card__icon">{node.kind === 'dir' ? '📁' : fileIcon(node.name)}</span>
                <div>
                  <h3>{node.name}</h3>
                  <div className="detail-card__tags">
                    <span className="tag">{node.tag}</span>
                    <span className={`tag ${TOUCH[node.touch].cls}`}>{TOUCH[node.touch].label}</span>
                  </div>
                </div>
              </div>
              <p>{node.desc}</p>
            </div>
            {showSrc && <CodeBlock code={showSrc} filename={node.name} />}
            {node.kind === 'dir' && node.children && (
              <div className="dir-list">
                {node.children.map((c) => (
                  <button key={c.id} className="dir-list__item" onClick={() => {
                    setSelected(c.id)
                    if (c.kind === 'dir' && !openDirs.has(c.id)) toggleDir(c.id)
                  }}>
                    <span className="dir-list__icon">{c.kind === 'dir' ? '📁' : fileIcon(c.name)}</span>
                    <span className="dir-list__text">
                      <b>{c.name}</b>
                      <small>{c.desc}</small>
                    </span>
                    <span className={`touch-dot ${TOUCH[c.touch].cls}`} />
                  </button>
                ))}
              </div>
            )}
            {!showSrc && node.kind === 'file' && (
              <div className="empty-hint">エディタでこのファイルを開いて、中身を見てみましょう。</div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>🔗 画面が表示されるまでの「ファイルのリレー」</h2>
          <p>ブラウザは index.html から読み始め、import をたどって次々とファイルを読み込んでいきます。</p>
        </div>
        <div className="chain">
          {ENTRY_CHAIN.map((n, i) => (
            <div className="chain__item" key={n.id}>
              <button className={`chain__node ${selected === n.id ? 'is-active' : ''}`}
                onClick={() => { setSelected(n.id); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                <span className="chain__n">{i + 1}</span>
                <span className="chain__name">{n.name}</span>
                <small>{n.tag}</small>
              </button>
              {i < ENTRY_CHAIN.length - 1 && <span className="chain__arrow">→</span>}
            </div>
          ))}
        </div>
        <Callout type="tip" title="迷ったらこう考えよう">
          <ul className="list">
            <li><b>新しいページを作りたい</b> → <code>src/pages/</code> にファイルを作り、<code>routes.js</code> に登録</li>
            <li><b>使い回す部品を作りたい</b> → <code>src/components/</code> に作る</li>
            <li><b>色やフォントを変えたい</b> → <code>src/styles/global.css</code> の <code>:root</code></li>
            <li><b>ライブラリを追加したい</b> → <code>npm install ○○</code>（package.json が更新される）</li>
          </ul>
        </Callout>
      </section>

      <StructureCheckpoint />
    </div>
  )
}
