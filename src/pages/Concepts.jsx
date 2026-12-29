import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import Callout from '../components/Callout.jsx'
import Checkpoint from '../components/Checkpoint.jsx'

/* ───────────── 各デモ ───────────── */

function JsxDemo() {
  const [title, setTitle] = useState('こんにちは！')
  const [text, setText] = useState('React の世界へようこそ')
  return (
    <div className="demo">
      <div className="demo__inputs">
        <label className="field"><span>&lt;h1&gt; の文字</span><input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <label className="field"><span>&lt;p&gt; の文字</span><input value={text} onChange={(e) => setText(e.target.value)} /></label>
      </div>
      <div className="demo__out">
        <h1 className="demo-h">{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  )
}

function BraceDemo() {
  const [name, setName] = useState('たろう')
  const [age, setAge] = useState(20)
  return (
    <div className="demo">
      <div className="demo__inputs">
        <label className="field"><span>name の中身</span><input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="field"><span>age の中身 = {age}</span><input type="range" min="1" max="99" value={age} onChange={(e) => setAge(Number(e.target.value))} /></label>
      </div>
      <div className="demo__out">
        <h1 className="demo-h">{name} のページ</h1>
        <p>年齢は {age} 歳</p>
        <p>来年は {age + 1} 歳</p>
      </div>
    </div>
  )
}

function ClickDemo() {
  const [shown, setShown] = useState(0)
  return (
    <div className="demo">
      <div className="demo__out demo__out--center">
        <button className="fancy-btn fancy-btn--lg" style={{ background: '#7c3aed' }} onClick={() => setShown(Date.now())}>
          押してね
        </button>
        {shown > 0 && (
          <div className="fake-alert" key={shown}>
            <small>localhost:5173 の内容</small>
            <p>押された！</p>
            <button onClick={() => setShown(0)}>OK</button>
          </div>
        )}
      </div>
    </div>
  )
}

function CounterDemo() {
  const [count, setCount] = useState(0)
  return (
    <div className="demo">
      <div className="demo__out demo__out--center">
        <div className="counter">
          <span className="counter__value" key={count}>{count}</span>
        </div>
        <button className="fancy-btn fancy-btn--md" style={{ background: '#7c3aed' }} onClick={() => setCount(count + 1)}>＋1</button>
        <p className="muted">押すたびに count が 1 増えて、画面の数字も自動で変わります</p>
      </div>
    </div>
  )
}

/* ───────────── ワザのデータ ───────────── */

const CONCEPTS = [
  {
    key: 'jsx', icon: '🏷', title: '画面を書く', en: 'JSX',
    summary: 'React では、JavaScript のファイルの中に HTML とほぼ同じ書き方で画面を書きます。この書き方を「JSX」と呼びます。',
    analogy: 'HTML をそのまま JavaScript の中に持ってきたもの',
    code: `export default function Hello() {
  return (
    <div>
      <h1>こんにちは！</h1>
      <p>React の世界へようこそ</p>
    </div>
  )
}`,
    notes: {
      1: 'Hello という名前の「部品」を作る',
      2: '画面に出すものを返す',
      3: 'ここから画面の中身（全体を div で囲む）',
      4: '大きな見出し',
      5: 'ふつうの文章',
      6: '画面の中身おわり',
    },
    points: ['HTML の class は、React では className と書く', '画面の中身は、必ず1つの <div> などで全体を囲む'],
    Demo: JsxDemo,
  },
  {
    key: 'brace', icon: '🧩', title: '値をはめこむ', en: '{ }',
    summary: '{ } で囲むと、その場所に変数の中身や計算の結果をはめこめます。変数を変えるだけで、画面の文字も変わります。',
    analogy: '{ } は「ここに中身を入れてね」という空欄',
    code: `export default function Profile() {
  const name = 'たろう'
  const age = 20

  return (
    <div>
      <h1>{name} のページ</h1>
      <p>年齢は {age} 歳</p>
      <p>来年は {age + 1} 歳</p>
    </div>
  )
}`,
    notes: {
      2: 'name という箱に「たろう」を入れる',
      3: 'age という箱に 20 を入れる',
      7: '{name} → 「たろう」が入る',
      8: '{age} → 20 が入る',
      9: '{age + 1} → 計算して 21 が入る',
    },
    points: ['文字は \'たろう\' のようにクォートで囲む。数字はそのまま書く', '{ } の中では足し算などの計算もできる'],
    Demo: BraceDemo,
  },
  {
    key: 'click', icon: '👆', title: 'クリックに反応する', en: 'onClick',
    summary: 'ボタンに onClick を付けると、「押されたときにやること」を決められます。',
    analogy: '「押されたら、これをやってね」という予約',
    code: `export default function AlertButton() {
  return (
    <button onClick={() => alert('押された！')}>
      押してね
    </button>
  )
}`,
    notes: {
      3: '押されたら alert（お知らせ）を出す',
      4: 'ボタンに表示する文字',
    },
    points: ['onClick={() => やること} の形をそのまま覚えればOK', 'alert(\'...\') はブラウザにお知らせを出す命令'],
    Demo: ClickDemo,
  },
  {
    key: 'state', icon: '🧠', title: '数を覚えておく', en: 'useState',
    summary: 'useState を使うと、部品が「数」や「文字」を覚えておけます。覚えている値を変えると、画面も自動で書き換わります。',
    analogy: '部品が持っているメモ帳。書き換えると画面にすぐ反映される',
    code: `import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>＋1</button>
    </div>
  )
}`,
    notes: {
      1: 'React から useState という道具を借りる',
      4: 'count（今の数）と setCount（数を変える命令）。最初は 0',
      8: '今の数を表示する',
      9: '押されたら、count を 1 増やす',
    },
    points: ['値を変えるときは、必ず setCount(新しい値) を使う', '値が変わると、React が画面を自動で書き直してくれる'],
    Demo: CounterDemo,
  },
]

/* ───────────── チェックポイント：穴埋め ───────────── */
const BLANKS = [
  { key: 'jsx', skill: '画面を書く', context: '// 大きな見出しを出す', before: '<', after: '>こんにちは！</h1>', answers: ['h1'], hint: '閉じタグ </h1> と同じ名前' },
  { key: 'brace', skill: '値をはめこむ', context: "const name = 'たろう'", before: '<h1>{', after: '} のページ</h1>', answers: ['name'], hint: 'はめこみたい箱（変数）の名前' },
  { key: 'click', skill: 'クリックに反応する', context: '// 押されたら alert を出す', before: '<button ', after: "={() => alert('押された！')}>", answers: ['onClick'], hint: 'on + Click（大文字の C）' },
  { key: 'state', skill: '数を覚えておく', context: '// count を変える命令を作る', before: 'const [count, ', after: '] = useState(0)', answers: ['setCount'], hint: 'set + Count' },
]

function ConceptsCheckpoint() {
  const [values, setValues] = useState({})
  const isOk = (b) => b.answers.includes((values[b.key] || '').trim())
  return (
    <Checkpoint
      id="/concepts"
      title="穴埋めでワザを確認しよう"
      lead="空欄にコードを書き込んでください。正解すると緑色になります。わからなければ上のタブで見直そう。"
      tasks={BLANKS.map((b) => ({ label: <>「{b.skill}」の空欄を埋める</>, done: isOk(b) }))}
    >
      <div className="blanks">
        {BLANKS.map((b) => (
          <div key={b.key} className={`blank ${isOk(b) ? 'is-ok' : ''}`}>
            <span className="blank__skill">{b.skill}</span>
            <code className="blank__context">{b.context}</code>
            <div className="blank__line">
              <span>{b.before}</span>
              <input
                value={values[b.key] || ''}
                onChange={(e) => setValues({ ...values, [b.key]: e.target.value })}
                placeholder="？"
                size={Math.max(4, (values[b.key] || '').length + 1)}
                spellCheck={false}
                autoCapitalize="off"
              />
              <span>{b.after}</span>
              <span className="blank__mark">{isOk(b) ? '✓' : ''}</span>
            </div>
            <small className="blank__hint">ヒント：{b.hint}</small>
          </div>
        ))}
      </div>
    </Checkpoint>
  )
}

export default function Concepts() {
  const [active, setActive] = useState('jsx')
  const idx = CONCEPTS.findIndex((c) => c.key === active)
  const c = CONCEPTS[idx]
  const Demo = c.Demo

  return (
    <div>
      <PageHeader
        num="04"
        eyebrow="Core Concepts"
        title="React の基本ワザ 4 つ"
        lead="まずはこの4つだけ覚えればOK。コードの横の黄色い「日本語訳」を読みながら、下のデモを触ってみましょう。"
      />

      <div className="concept-tabs concept-tabs--4">
        {CONCEPTS.map((item, i) => (
          <button key={item.key} className={`concept-tab ${active === item.key ? 'is-active' : ''}`} onClick={() => setActive(item.key)}>
            <span className="concept-tab__icon">{item.icon}</span>
            <span>
              <small>{String(i + 1).padStart(2, '0')} · {item.en}</small>
              <b>{item.title}</b>
            </span>
          </button>
        ))}
      </div>

      <section className="section concept" key={c.key}>
        <div className="concept__intro">
          <div>
            <span className="concept__en">{c.en}</span>
            <h2 className="concept__title">{c.icon} {c.title}</h2>
            <p className="concept__summary">{c.summary}</p>
          </div>
          <div className="analogy">
            <span>たとえるなら</span>
            <p>{c.analogy}</p>
          </div>
        </div>

        <div className="code-label">
          <span className="code-label__pill code-label__pill--make">コード</span>
          黄色い文字は「その行が何をしているか」の日本語訳です
        </div>
        <CodeBlock code={c.code} filename={`${c.en}.jsx`} notes={c.notes} />

        <div className="demo-wrap demo-wrap--wide">
          <div className="demo-wrap__label"><span className="live-dot" /> 動かしてみよう</div>
          <Demo />
        </div>

        <Callout type="tip" title="覚えておきたいこと">
          <ul className="list">{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </Callout>

        <div className="concept__pager">
          <button className="chip-btn" disabled={idx === 0} onClick={() => setActive(CONCEPTS[idx - 1].key)}>← 前のワザ</button>
          <span className="muted">{idx + 1} / {CONCEPTS.length}</span>
          <button className="chip-btn" disabled={idx === CONCEPTS.length - 1} onClick={() => setActive(CONCEPTS[idx + 1].key)}>次のワザ →</button>
        </div>
      </section>

      <ConceptsCheckpoint />
    </div>
  )
}
