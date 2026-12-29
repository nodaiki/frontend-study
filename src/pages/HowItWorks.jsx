import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import Callout from '../components/Callout.jsx'
import Checkpoint from '../components/Checkpoint.jsx'

/* ───────────── A. URL を打ってから表示されるまで ───────────── */
const FLOW = [
  { icon: '⌨️', title: 'URLを入力', body: 'ブラウザのアドレス欄に https://example.com と打ってEnter。ブラウザは「このページください」というお願い（リクエスト）を作ります。' },
  { icon: '📡', title: 'サーバーへリクエスト', body: 'インターネットの向こうにある「サーバー」というコンピューターにお願いが届きます。今回の勉強会では Docker の中で動く Vite がサーバー役です。' },
  { icon: '📦', title: 'ファイルが届く', body: 'サーバーは HTML・CSS・JavaScript のファイルを返します（レスポンス）。Webページの正体は、ただのテキストファイルなんです。' },
  { icon: '🎨', title: 'ブラウザが描画', body: 'ブラウザが HTML で骨組みを作り、CSS で色や配置を整え、JavaScript でボタンなどに動きを付けて画面が完成！' },
]

function RequestFlow() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setStep((s) => (s + 1) % FLOW.length), 2600)
    return () => clearInterval(t)
  }, [playing])

  return (
    <div className="flow card">
      <div className="flow__track">
        <div className="flow__line">
          <div className="flow__line-fill" style={{ width: `${(step / (FLOW.length - 1)) * 100}%` }} />
        </div>
        {FLOW.map((f, i) => (
          <button
            key={f.title}
            className={`flow__node ${i === step ? 'is-active' : ''} ${i < step ? 'is-done' : ''}`}
            onClick={() => { setStep(i); setPlaying(false) }}
          >
            <span className="flow__icon">{f.icon}</span>
            <span className="flow__label">{f.title}</span>
          </button>
        ))}
      </div>
      <div className="flow__detail" key={step}>
        <span className="flow__step">STEP {step + 1}</span>
        <h3>{FLOW[step].title}</h3>
        <p>{FLOW[step].body}</p>
      </div>
      <button className="chip-btn" onClick={() => setPlaying(!playing)}>
        {playing ? '⏸ 一時停止' : '▶ 自動再生'}
      </button>
    </div>
  )
}

/* ───────────── B. HTML / CSS / JS の 3 兄弟 ───────────── */
const LAYER_CODE = {
  html: `<div class="post">
  <h3>今日のランチ 🍛</h3>
  <p>近所のカレー屋さんが最高だった！</p>
  <button id="like">♡ いいね 0</button>
</div>`,
  css: `.post {
  background: #ffffff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,.2);
}
button {
  background: #ff4d8d;
  color: white;
  border-radius: 999px;
}`,
  js: `const button = document.querySelector('#like')
let count = 0

button.addEventListener('click', () => {
  count = count + 1
  button.textContent = '♥ いいね ' + count
})`,
}

const LAYERS = [
  { key: 'html', label: 'HTML', role: '骨組み', house: '🏗️ 家の柱や壁', color: 'orange' },
  { key: 'css', label: 'CSS', role: '見た目', house: '🎨 壁紙や家具', color: 'blue' },
  { key: 'js', label: 'JavaScript', role: '動き', house: '💡 電気や水道', color: 'yellow' },
]

function LayerDemo() {
  const [on, setOn] = useState({ html: true, css: true, js: true })
  const [likes, setLikes] = useState(0)
  const [tab, setTab] = useState('html')
  const [nudge, setNudge] = useState(false)

  const toggle = (key) => {
    if (key === 'html') return // HTML がないと何も表示されないので固定
    setOn({ ...on, [key]: !on[key] })
  }

  const onLike = () => {
    if (!on.js) {
      setNudge(true)
      setTimeout(() => setNudge(false), 1800)
      return
    }
    setLikes(likes + 1)
  }

  return (
    <div className="layer-demo">
      <div className="layer-demo__controls">
        {LAYERS.map((l) => (
          <button
            key={l.key}
            className={`layer-toggle layer-toggle--${l.color} ${on[l.key] ? 'is-on' : ''}`}
            onClick={() => toggle(l.key)}
            title={l.key === 'html' ? 'HTMLは常にON（ないと何も出ない！）' : ''}
          >
            <span className="layer-toggle__switch"><i /></span>
            <span className="layer-toggle__text">
              <b>{l.label}</b>
              <small>{l.role} ／ {l.house}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="grid-2">
        <div className="browser">
          <div className="browser__bar">
            <span className="code__dots"><i /><i /><i /></span>
            <span className="browser__url">🔒 localhost:5173/lunch.html</span>
          </div>
          <div className={`browser__view ${on.css ? 'with-css' : 'no-css'}`}>
            <div className="demo-post">
              <h3>今日のランチ 🍛</h3>
              <p>近所のカレー屋さんが最高だった！</p>
              <button onClick={onLike}>
                {likes > 0 ? '♥' : '♡'} いいね {likes}
              </button>
            </div>
            {nudge && <div className="demo-toast">🔌 JavaScript がOFFなので、押しても反応しません…</div>}
          </div>
        </div>

        <div>
          <div className="tabs">
            {LAYERS.map((l) => (
              <button
                key={l.key}
                className={`tabs__btn ${tab === l.key ? 'is-active' : ''} ${!on[l.key] ? 'is-off' : ''}`}
                onClick={() => setTab(l.key)}
              >
                {l.label}
              </button>
            ))}
          </div>
          <CodeBlock
            code={LAYER_CODE[tab]}
            filename={{ html: 'index.html', css: 'style.css', js: 'script.js' }[tab]}
            lang={tab === 'html' ? 'html' : tab === 'css' ? 'css' : 'js'}
            compact
          />
        </div>
      </div>

      <Callout type="try">
        CSS のスイッチを OFF にすると、真っ白で地味な「素のHTML」になります。
        JavaScript を OFF にすると、いいねボタンを押しても何も起きません。
        <strong>3つそろって、はじめて「Webページ」</strong>になるんです。
      </Callout>
    </div>
  )
}

/* ───────────── C. 素の JS vs React ───────────── */
const VANILLA = `// 素の JavaScript：「どう変えるか」を全部自分で書く
let count = 0
const label = document.querySelector('#count')
const button = document.querySelector('#plus')

button.addEventListener('click', () => {
  count = count + 1
  label.textContent = count   // ← 画面の書き換えも自分で
})`

const REACT = `// React：「どう見えるべきか」を書くだけ
function Counter() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  )
}   // ← 画面の書き換えは React が自動でやってくれる`

/* ───────────── D. 開発環境の全体像 ───────────── */
const ENV_PARTS = {
  editor: { title: 'エディタ（VS Code など）', body: 'あなたがコードを書く場所。src/ フォルダの .jsx ファイルを編集して保存します。' },
  volume: { title: 'ボリューム（フォルダ共有）', body: 'docker-compose.yml の volumes 設定で、PCのフォルダをコンテナの中にそのまま見せています。だから保存した瞬間にコンテナ側にも反映されます。' },
  node: { title: 'Node.js', body: 'ブラウザの外で JavaScript を動かすための実行環境。Vite や npm は Node.js の上で動きます。Docker イメージに入っているので、PCへのインストールは不要。' },
  vite: { title: 'Vite（ヴィート）', body: '開発用サーバー。JSX をブラウザが読める JavaScript に変換して配ってくれます。ファイルの変更を検知すると、ブラウザに「更新して！」と即座に通知（HMR）。' },
  browser: { title: 'ブラウザ', body: 'http://localhost:5173 にアクセスすると、ポート転送（5173:5173）を通ってコンテナ内の Vite に届きます。' },
}

function EnvDiagram() {
  const [active, setActive] = useState('vite')
  const part = (key, children, extra = '') => (
    <button
      className={`env__part ${extra} ${active === key ? 'is-active' : ''}`}
      onMouseEnter={() => setActive(key)}
      onFocus={() => setActive(key)}
      onClick={() => setActive(key)}
    >
      {children}
    </button>
  )

  return (
    <div className="env card">
      <div className="env__diagram">
        <div className="env__zone env__zone--pc">
          <span className="env__zone-label">💻 あなたのPC</span>
          {part('editor', <><b>📝 エディタ</b><small>src/App.jsx を保存</small></>)}
          {part('browser', <><b>🌐 ブラウザ</b><small>localhost:5173</small></>)}
        </div>

        <div className="env__arrows">
          {part('volume', <><span className="env__arrow">⇄</span><small>volume で<br />フォルダ共有</small></>, 'env__part--link')}
          <div className="env__part env__part--link env__port">
            <span className="env__arrow">⇄</span>
            <small>ポート<br />5173:5173</small>
          </div>
        </div>

        <div className="env__zone env__zone--docker">
          <span className="env__zone-label">🐳 Docker コンテナ</span>
          {part('node', <><b>🟩 Node.js</b><small>JSの実行環境</small></>)}
          {part('vite', <><b>⚡ Vite</b><small>開発サーバー :5173</small></>)}
        </div>
      </div>
      <div className="env__info" key={active}>
        <h4>{ENV_PARTS[active].title}</h4>
        <p>{ENV_PARTS[active].body}</p>
      </div>
    </div>
  )
}

/* ───────────── チェックポイント：ミニエディタ ───────────── */
const LAB_START = {
  html: `<div class="post">
  <h3>今日のランチ 🍛</h3>
  <p>近所のカレー屋さんが最高だった！</p>
  <button id="like">♡ いいね 0</button>
</div>`,
  css: `.post {
  font-family: sans-serif;
  padding: 24px;
}

button {
  background: #ff4d8d;
  color: white;
  border: none;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 15px;
}`,
  js: `const button = document.querySelector('#like')
let count = 0

button.addEventListener('click', () => {
  count = count + 1
  button.textContent = '♥ いいね ' + count
})`,
}
const LAB_FILES = { html: 'index.html', css: 'style.css', js: 'script.js' }
const PINK = 'rgb(255, 77, 141)'

function MiniLab({ onCheck }) {
  const [code, setCode] = useState(LAB_START)
  const [tab, setTab] = useState('html')
  const frame = useRef(null)

  const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${code.css}</style></head>
<body>${code.html}<script>${code.js}<\/script></body></html>`

  // プレビューが読み込まれたら、HTML と CSS の書き換えを判定する
  const onLoad = () => {
    const win = frame.current?.contentWindow
    const d = frame.current?.contentDocument
    if (!d || !win) return
    const h3 = d.querySelector('h3')
    const btn = d.querySelector('button')
    const title = h3?.textContent.trim() ?? ''
    const bg = btn ? win.getComputedStyle(btn).backgroundColor : ''
    onCheck({
      html: title !== '' && title !== '今日のランチ 🍛',
      css: !!btn && bg !== PINK && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'rgb(239, 239, 239)',
    })
    // JS は「最初の1回のクリックで 10 になったか」で判定する
    let clicks = 0
    btn?.addEventListener('click', () => {
      clicks += 1
      if (clicks === 1 && /(^|\D)10(\D|$)/.test(btn.textContent)) onCheck({ js: true })
    })
  }

  return (
    <div className="grid-2 grid-2--top">
      <div>
        <div className="tabs">
          {Object.entries(LAB_FILES).map(([k, f]) => (
            <button key={k} className={`tabs__btn ${tab === k ? 'is-active' : ''}`} onClick={() => setTab(k)}>{f}</button>
          ))}
        </div>
        <div className="cp-editor">
          <div className="code__bar">
            <span className="code__dots"><i /><i /><i /></span>
            <span className="code__file">{LAB_FILES[tab]}（ここを直接書き換えられます）</span>
            <button className="code__copy" onClick={() => setCode({ ...code, [tab]: LAB_START[tab] })}>元に戻す</button>
          </div>
          <textarea
            value={code[tab]}
            onChange={(e) => setCode({ ...code, [tab]: e.target.value })}
            spellCheck={false}
          />
        </div>
      </div>
      <div className="browser">
        <div className="browser__bar">
          <span className="code__dots"><i /><i /><i /></span>
          <span className="browser__url">🔒 localhost:5173/lunch.html</span>
        </div>
        <iframe ref={frame} className="cp-frame" title="プレビュー" srcDoc={doc} onLoad={onLoad} />
      </div>
    </div>
  )
}

function HowCheckpoint() {
  const [checks, setChecks] = useState({ html: false, css: false, js: false })
  const onCheck = (next) => setChecks((c) => ({ ...c, ...next, js: c.js || !!next.js }))
  return (
    <Checkpoint
      id="/how"
      title="HTML・CSS・JS をそれぞれ書き換えよう"
      lead="下のエディタは直接書き換えられます。タブを切り替えて、3つのファイルを1つずつ変えてみよう。"
      tasks={[
        { label: <><b>HTML</b>：&lt;h3&gt; の見出しを、自分の好きなランチに変える</>, done: checks.html },
        { label: <><b>CSS</b>：ボタンの background をピンク以外の色に変える（例：blue, #22c55e）</>, done: checks.css },
        { label: <><b>JavaScript</b>：1回押したら <b>10</b> 増えるようにして、ボタンを押してみる</>, done: checks.js },
      ]}
    >
      <MiniLab onCheck={onCheck} />
    </Checkpoint>
  )
}

export default function HowItWorks() {
  return (
    <div>
      <PageHeader
        num="01"
        eyebrow="How the Web Works"
        title="Webページが映るまで"
        lead="フロントエンドとは「ブラウザに映る部分」をつくる仕事。まずは、ブラウザが画面を表示するまでの流れと、登場人物を知りましょう。"
      />

      <section className="section">
        <div className="section__head">
          <h2>① URLを打ってから、画面が出るまで</h2>
          <p>丸をクリックすると各ステップの説明が見られます。</p>
        </div>
        <RequestFlow />
      </section>

      <section className="section">
        <div className="section__head">
          <h2>② HTML・CSS・JavaScript の3兄弟</h2>
          <p>Webページはこの3種類のファイルでできています。スイッチを切り替えて違いを体感しよう。</p>
        </div>
        <LayerDemo />
      </section>

      <section className="section">
        <div className="section__head">
          <h2>③ じゃあ React って何？</h2>
          <p>React は JavaScript の「ライブラリ」。画面づくりをぐっと楽にしてくれる道具です。</p>
        </div>
        <div className="grid-2">
          <div className="compare">
            <span className="compare__tag compare__tag--old">素の JavaScript</span>
            <CodeBlock code={VANILLA} filename="script.js" lang="js" compact />
            <p className="compare__note">「ボタンを探して」「クリックされたら」「文字を書き換える」…と<strong>手順</strong>を全部書く必要がある。</p>
          </div>
          <div className="compare">
            <span className="compare__tag compare__tag--new">React</span>
            <CodeBlock code={REACT} filename="Counter.jsx" compact />
            <p className="compare__note">「count を表示するボタン」と<strong>完成形</strong>を書くだけ。count が変われば、画面の数字は React が自動で書き換えてくれる。</p>
          </div>
        </div>
        <Callout type="tip" title="React の3つのうれしさ">
          <ul className="list">
            <li><b>HTML とほぼ同じ書き方</b>で画面を書ける</li>
            <li>数字などの<b>データが変わると、画面が自動で書き換わる</b>（自分で書き換えなくていい）</li>
            <li>ボタンやカードを<b>「部品」</b>にして、何度でも使い回せる</li>
          </ul>
        </Callout>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>④ 今回の開発環境の全体像</h2>
          <p>各パーツにマウスを乗せると説明が出ます。</p>
        </div>
        <EnvDiagram />
      </section>

      <HowCheckpoint />
    </div>
  )
}
