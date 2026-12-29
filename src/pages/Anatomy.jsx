import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import Callout from '../components/Callout.jsx'
import Checkpoint from '../components/Checkpoint.jsx'
import ErrorBoundary from '../components/ErrorBoundary.jsx'
import MyCard from '../checkpoints/MyCard.jsx'
import myCardSrc from '../checkpoints/MyCard.jsx?raw'

const EMOJIS = ['🐱', '🐶', '🦊', '🐼', '🐸', '🦄']

// 画面のどこが、コードの何行目か
const LINE_MAP = { emoji: [8], name: [9], message: [10], likes: [4, 11, 12] }

// ファイルを構成するパーツ（凡例）
const PARTS = [
  { key: 'import', n: '①', title: '道具を借りる', desc: 'React から useState という道具を借りてくる。', lines: [1], color: 'violet' },
  { key: 'func', n: '②', title: '部品の名前', desc: 'MemberCard という名前の「部品」を作る。名前は大文字で始める。', lines: [3, 16], color: 'cyan' },
  { key: 'state', n: '③', title: '覚えておく数', desc: 'いいねの数（likes）を覚えておく。最初は 0。', lines: [4], color: 'yellow' },
  { key: 'jsx', n: '④', title: '画面の見た目', desc: 'return の中に、画面にどう見えるかを HTML のように書く。', lines: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], color: 'green' },
  { key: 'event', n: '⑤', title: '押されたら', desc: 'ボタンが押されたら、likes を 1 増やす。', lines: [11], color: 'orange' },
]

function buildCode(p) {
  return `import { useState } from 'react'

export default function MemberCard() {
  const [likes, setLikes] = useState(0)

  return (
    <div className="card">
      <span className="emoji">${p.emoji}</span>
      <h2>${p.name}</h2>
      <p>${p.message}</p>
      <button onClick={() => setLikes(likes + 1)}>
        ♥ {likes}
      </button>
    </div>
  )
}`
}

const NOTES = {
  1: '道具を借りる',
  3: 'MemberCard という部品を作る',
  4: 'いいねの数を覚える（最初は 0）',
  6: 'ここから画面の見た目',
  8: '絵文字',
  9: '名前（大きめの文字）',
  10: 'ひとこと',
  11: '押されたら likes を 1 増やす',
  12: '今のいいねの数を表示',
}

/* ───────────── チェックポイント ───────────── */
function AnatomyCheckpoint() {
  return (
    <Checkpoint
      id="/anatomy"
      title="エディタでカードを書き換えよう"
      lead="上で触ったカードと同じものが src/checkpoints/MyCard.jsx にあります。エディタで開いて、文字を書き換えて保存してください。"
      tasks={[
        { label: <>&lt;h2&gt; の「たろう」を自分の名前に変える</>, done: !myCardSrc.includes('<h2>たろう</h2>') },
        { label: <>&lt;p&gt; の「よろしくね！」を好きなひとことに変える</>, done: !myCardSrc.includes('<p>よろしくね！</p>') },
        { label: <>絵文字 🐱 を好きなものに変える</>, done: !myCardSrc.includes('member-card__emoji">🐱<') },
      ]}
    >
      <div className="grid-2 grid-2--top">
        <CodeBlock code={myCardSrc} filename="src/checkpoints/MyCard.jsx" />
        <div className="preview-stage preview-stage--compact">
          <span className="preview-stage__label">あなたのコードの実行結果</span>
          <ErrorBoundary resetKey={myCardSrc}>
            <MyCard />
          </ErrorBoundary>
        </div>
      </div>
    </Checkpoint>
  )
}

export default function Anatomy() {
  const [card, setCard] = useState({ name: 'たろう', message: 'よろしくね！', emoji: '🐱' })
  const [likes, setLikes] = useState(0)
  const [flash, setFlash] = useState({ lines: [], key: 0 })
  const [hoverLines, setHoverLines] = useState([])
  const [activePart, setActivePart] = useState(null)

  const pulse = (key) => setFlash({ lines: LINE_MAP[key], key: Date.now() })
  const update = (key, value) => {
    setCard({ ...card, [key]: value })
    pulse(key)
  }
  const hoverPart = (part) => {
    setActivePart(part?.key ?? null)
    setHoverLines(part ? part.lines : [])
  }
  const hoverPreview = (key) => setHoverLines(key ? LINE_MAP[key] : [])

  return (
    <div>
      <PageHeader
        num="03"
        eyebrow="Component Anatomy"
        title="React のファイルを解剖しよう"
        lead="React の画面は「部品（コンポーネント）」を組み合わせて作ります。部品は1つのファイルに書かれています。左で文字を変えると、下のコードのどの行が変わるかが光ってわかります。"
      />

      <section className="section">
        <div className="anatomy">
          <div className="card anatomy__controls">
            <h3 className="panel-title">✏️ カードの中身を変えてみよう</h3>
            <label className="field">
              <span>名前 <small>9行目</small></span>
              <input value={card.name} maxLength={12} onChange={(e) => update('name', e.target.value)} />
            </label>
            <label className="field">
              <span>ひとこと <small>10行目</small></span>
              <input value={card.message} maxLength={20} onChange={(e) => update('message', e.target.value)} />
            </label>
            <div className="field">
              <span>絵文字 <small>8行目</small></span>
              <div className="choice-row">
                {EMOJIS.map((e) => (
                  <button key={e} className={`choice ${card.emoji === e ? 'is-active' : ''}`} onClick={() => update('emoji', e)}>{e}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="anatomy__preview">
            <div className="preview-stage">
              <span className="preview-stage__label">ブラウザでの見た目</span>
              <div className="member-card">
                <span className="member-card__emoji" onMouseEnter={() => hoverPreview('emoji')} onMouseLeave={() => hoverPreview(null)}>{card.emoji}</span>
                <h2 onMouseEnter={() => hoverPreview('name')} onMouseLeave={() => hoverPreview(null)}>{card.name || '　'}</h2>
                <p onMouseEnter={() => hoverPreview('message')} onMouseLeave={() => hoverPreview(null)}>{card.message || '　'}</p>
                <button
                  onClick={() => { setLikes(likes + 1); pulse('likes') }}
                  onMouseEnter={() => hoverPreview('likes')}
                  onMouseLeave={() => hoverPreview(null)}
                >
                  ♥ {likes}
                </button>
              </div>
              <p className="preview-stage__hint">👆 カードにマウスを乗せると、下のコードの該当行が光ります。♥ も押してみよう</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="code-label">
          <span className="code-label__pill code-label__pill--make">このカードのコード</span>
          黄色い文字は「その行が何をしているか」の日本語訳です
        </div>
        <CodeBlock
          code={buildCode(card)}
          filename="MemberCard.jsx"
          flash={flash.lines}
          flashKey={flash.key}
          highlight={hoverLines}
          dim
          notes={NOTES}
        />
      </section>

      <section className="section">
        <div className="section__head">
          <h2>🧬 部品のファイルは 5 つのパーツでできている</h2>
          <p>カードにマウスを乗せると、上のコードの該当行が光ります。</p>
        </div>
        <div className="parts">
          {PARTS.map((part) => (
            <div
              key={part.key}
              className={`part part--${part.color} ${activePart === part.key ? 'is-active' : ''}`}
              onMouseEnter={() => hoverPart(part)}
              onMouseLeave={() => hoverPart(null)}
            >
              <span className="part__n">{part.n}</span>
              <h4>{part.title}</h4>
              <p>{part.desc}</p>
              <small>{part.lines.length > 2 ? `${part.lines[0]}〜${part.lines.at(-1)} 行目` : `${part.lines.join('・')} 行目`}</small>
            </div>
          ))}
        </div>
        <Callout type="tip" title="ひとことで言うと">
          React の部品は <b>「画面の見た目（④）を返す関数」</b> です。
          見た目の部分は HTML とほぼ同じなので、まずは ④ の中の文字を書き換えるところから始めればOK！
        </Callout>
      </section>

      <AnatomyCheckpoint />
    </div>
  )
}
