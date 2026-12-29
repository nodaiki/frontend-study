import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import CodeBlock from '../components/CodeBlock.jsx'
import Callout from '../components/Callout.jsx'
import ErrorBoundary from '../components/ErrorBoundary.jsx'
import Checkpoint from '../components/Checkpoint.jsx'


// ハンズオンで編集する部品そのもの
import Hello from '../workshop/Step1Hello.jsx'
import Variables from '../workshop/Step2Variables.jsx'
import Counter from '../workshop/Step3Counter.jsx'
import StyleShowcase from '../workshop/Step4Style.jsx'
import '../workshop/workshop.css'

// 同じファイルの「中身（文字列）」も読み込んで、画面に表示する
import helloSrc from '../workshop/Step1Hello.jsx?raw'
import variablesSrc from '../workshop/Step2Variables.jsx?raw'
import counterSrc from '../workshop/Step3Counter.jsx?raw'
import cssSrc from '../workshop/workshop.css?raw'

const STEPS = [
  {
    id: 1, title: '文字を書き換える', skill: '画面を書く', level: 1,
    goal: '保存すると、一瞬で画面が変わることを体験しよう。',
    file: 'src/workshop/Step1Hello.jsx', src: helloSrc, Component: Hello,
    checks: [
      { label: '<h1> の「〇〇」を自分の名前に変える', test: (src) => !/<h1>[^<]*〇〇/.test(src) },
      { label: '絵文字 👋 を好きなものに変える', test: (src) => !/ws-hello__emoji">👋</.test(src) },
      { label: '<p> の自己紹介文を書き換える', test: (src) => !src.includes('<p>フロントエンド勉強会に参加しています。</p>') },
    ],
    hints: ['保存は Mac なら ⌘+S、Windows なら Ctrl+S。', '<h1> と </h1> の間に書いた文字が、そのまま画面に表示されます。'],
    answer: `<span className="ws-hello__emoji">🚀</span>
<h1>こんにちは、山田です！</h1>
<p>React を勉強中です。好きな食べ物はカレー。</p>`,
  },
  {
    id: 2, title: '{ } で変数を表示する', skill: '値をはめこむ', level: 1,
    goal: '変数の中身を変えるだけで、画面の文字が変わることを確かめよう。',
    file: 'src/workshop/Step2Variables.jsx', src: variablesSrc, Component: Variables,
    checks: [
      { label: "name の 'たろう' を自分の名前に変える", test: (src) => !/const name = 'たろう'/.test(src) },
      { label: '{hobby} を書いて、趣味も画面に表示する', test: (src) => /\{\s*hobby\s*\}/.test(src) },
      { label: '{age + 1} で「来年は○歳」を表示する', optional: true, test: (src) => /\{\s*age\s*\+\s*1\s*\}/.test(src) },
    ],
    hints: ["文字は 'たろう' のようにクォート（'）で囲みます。", '<p>趣味：{hobby}</p> のように書くと、{hobby} の場所に「ゲーム」が入ります。'],
    answer: `const name = '山田'

// return の中
<h1>{name} のページ</h1>
<p>年齢：{age} 歳</p>
<p>趣味：{hobby}</p>
<p>来年は {age + 1} 歳</p>`,
  },
  {
    id: 3, title: 'カウンターを完成させる', skill: '数を覚えておく', level: 2,
    goal: 'ボタンを押して count を変えると、画面の数字が自動で変わることを体験しよう。',
    file: 'src/workshop/Step3Counter.jsx', src: counterSrc, Component: Counter,
    checks: [
      { label: '「−1」ボタンを追加する（setCount(count - 1)）', test: (src) => /setCount\(\s*count\s*-\s*1\s*\)/.test(src) },
      { label: '「リセット」ボタンを追加する（setCount(0)）', test: (src) => /setCount\(\s*0\s*\)/.test(src) },
      { label: '「＋10」ボタンを追加する', optional: true, test: (src) => /setCount\(\s*count\s*\+\s*10\s*\)/.test(src) },
    ],
    hints: ['すでにある「＋1」ボタンの行をまるごとコピーして、+ 1 の部分を書き換えるのが近道。', 'リセットは「count を 0 にする」なので setCount(0) です。'],
    answer: `<button onClick={() => setCount(count + 1)}>＋1</button>
<button onClick={() => setCount(count - 1)}>−1</button>
<button onClick={() => setCount(0)}>リセット</button>
<button onClick={() => setCount(count + 10)}>＋10</button>`,
  },
  {
    id: 4, title: 'CSS で見た目を変える', skill: 'CSS', level: 1,
    goal: '色や丸みの値を変えるだけで、デザインの雰囲気がガラッと変わることを知ろう。',
    file: 'src/workshop/workshop.css', src: cssSrc, srcLines: 20, Component: StyleShowcase,
    checks: [
      { label: '--ws-accent の色を変える（例: #ff6b6b や hotpink）', test: (src) => cssValue(src, '--ws-accent') !== '#7c5cff' },
      { label: '--ws-radius を 0px や 40px にしてみる', test: (src) => cssValue(src, '--ws-radius') !== '16px' },
      { label: '.ws-showcase h2 の font-size を変える', optional: true, test: (src) => !/font-size:\s*28px;\s*\/\* ← 文字の大きさ/.test(src) },
    ],
    hints: ['色は #ff6b6b のような16進数のほか、tomato や hotpink など英語の名前でも指定できます。', 'この CSS はミッション1〜3の画面にも効いています。前のミッションに戻って確認してみよう！'],
    answer: `.ws-root {
  --ws-accent: hotpink;
  --ws-accent-2: orange;
  --ws-radius: 40px;
}`,
  },
]

// CSS の中から「--変数名: 値;」の値を取り出す
function cssValue(src, name) {
  return src.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1].trim().toLowerCase() ?? ''
}

// 各ミッションの判定結果（必須の条件がすべて満たされたらクリア）
const judge = (step) => step.checks.map((c) => ({ ...c, ok: c.test(step.src) }))
const isCleared = (step) => judge(step).every((c) => c.optional || c.ok)

// 一度クリアしたミッションは localStorage に記録しておく
function useDone() {
  const [done, setDone] = useState(() => new Set(JSON.parse(localStorage.getItem('fs-done') || '[]')))
  const clearedNow = STEPS.filter(isCleared).map((s) => s.id).join(',')
  useEffect(() => {
    setDone((prev) => {
      const ids = clearedNow ? clearedNow.split(',').map(Number) : []
      if (ids.every((id) => prev.has(id))) return prev
      const next = new Set([...prev, ...ids])
      localStorage.setItem('fs-done', JSON.stringify([...next]))
      return next
    })
  }, [clearedNow])
  return done
}

// ファイルの中身が変わったら「変更を検知しました」を一瞬出す
// （ステップを切り替えただけのときは反応しない）
function useChangePulse(value, id) {
  const prev = useRef({ value, id })
  const [pulse, setPulse] = useState(0)
  useEffect(() => {
    const changed = prev.current.id === id && prev.current.value !== value
    if (prev.current.id !== id) setPulse(0)
    prev.current = { value, id }
    if (changed) setPulse(Date.now())
  }, [value, id])
  return pulse
}

export default function Workshop() {
  const [stepId, setStepId] = useState(1)
  const [openHints, setOpenHints] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const done = useDone()
  const step = STEPS.find((s) => s.id === stepId)
  const results = judge(step)
  const { Component } = step
  const pulse = useChangePulse(step.src, step.id)

  const shownSrc = step.srcLines
    ? step.src.split('\n').slice(0, step.srcLines).join('\n') + '\n/* … */'
    : step.src

  const go = (id) => {
    setStepId(id)
    setOpenHints(0)
    setShowAnswer(false)
  }

  return (
    <div>
      <PageHeader
        num="05"
        eyebrow="Hands-on Workshop"
        title="手を動かしてつくろう"
        lead="ここからは実際にファイルを編集します。エディタとブラウザを横に並べて、保存するたびに画面が変わるのを楽しみましょう。"
      >
        <div className="ws-progress">
          {STEPS.map((s) => (
            <span key={s.id} className={`ws-progress__dot ${done.has(s.id) ? 'is-done' : ''}`} />
          ))}
          <span>{STEPS.filter((s) => done.has(s.id)).length} / {STEPS.length} クリア</span>
        </div>
      </PageHeader>

      <Callout type="info" title="準備">
        <code>docker compose up</code> でサーバーを起動した状態で、エディタ（VS Code など）でこのフォルダを開いてください。
        コードを壊してもエラーが出るだけで、元に戻して保存すれば復活します。気軽にいじろう！
      </Callout>

      <div className="ws-steps">
        {STEPS.map((s) => (
          <button key={s.id} className={`ws-step ${s.id === stepId ? 'is-active' : ''} ${done.has(s.id) ? 'is-done' : ''}`} onClick={() => go(s.id)}>
            <span className="ws-step__n">{done.has(s.id) ? '✓' : s.id}</span>
            <span className="ws-step__text">
              <small>MISSION {s.id} · {s.skill}</small>
              <b>{s.title}</b>
            </span>
            <span className="ws-step__lv">{'★'.repeat(s.level)}{'☆'.repeat(3 - s.level)}</span>
          </button>
        ))}
      </div>

      <section className="section mission" key={step.id}>
        <div className="mission__head card">
          <div className="mission__meta">
            <span className="tag">MISSION {step.id}</span>
            <span className="tag tag--soft">{step.skill}</span>
            <span className="mission__lv">難易度 {'★'.repeat(step.level)}{'☆'.repeat(3 - step.level)}</span>
          </div>
          <h2>{step.title}</h2>
          <p>{step.goal}</p>
          <div className="file-path">
            <span>📝 編集するファイル</span>
            <code>{step.file}</code>
            <button className="chip-btn" onClick={() => navigator.clipboard?.writeText(step.file)}>パスをコピー</button>
          </div>
          <ul className="auto-checks">
            {results.map((c) => (
              <li key={c.label} className={c.ok ? 'is-ok' : ''}>
                <span className="auto-checks__tick">{c.ok ? '✓' : ''}</span>
                <span>{c.label}</span>
                {c.optional && <span className="auto-checks__opt">チャレンジ</span>}
              </li>
            ))}
          </ul>
          <p className="auto-checks__note">保存すると自動で判定されます（チャレンジはクリアに必須ではありません）</p>
        </div>

        <div className="grid-2 grid-2--top">
          <div className="mission__code">
            <div className="code-label">
              <span className="code-label__pill code-label__pill--make">いまのコード</span>
              保存すると自動で更新されます
              {pulse > 0 && <span className="hmr-toast" key={pulse}>⚡ 変更を検知しました</span>}
            </div>
            <CodeBlock code={shownSrc} filename={step.file.split('/').pop()} />
          </div>

          <div>
            <div className="code-label">
              <span className="code-label__pill code-label__pill--use">プレビュー</span>
              あなたのコードの実行結果
            </div>
            <div className={`ws-preview ${pulse > 0 ? 'is-pulse' : ''}`} key={`p-${pulse}`}>
              <div className="ws-root">
                <ErrorBoundary resetKey={step.src}>
                  <Component />
                </ErrorBoundary>
              </div>
            </div>

            <div className="hint-box">
              <div className="hint-box__head">
                <strong>💡 ヒント</strong>
                <span className="muted">{openHints} / {step.hints.length}</span>
              </div>
              {step.hints.slice(0, openHints).map((h, i) => (
                <p key={i} className="hint-box__item">{i + 1}. {h}</p>
              ))}
              <div className="hint-box__actions">
                {openHints < step.hints.length && (
                  <button className="chip-btn" onClick={() => setOpenHints(openHints + 1)}>ヒントを見る</button>
                )}
                <button className="chip-btn chip-btn--warn" onClick={() => setShowAnswer(!showAnswer)}>
                  {showAnswer ? '答えを隠す' : '🙈 答えを見る'}
                </button>
              </div>
              {showAnswer && <CodeBlock code={step.answer} filename="答えの例" lang={step.id === 4 ? 'css' : 'jsx'} compact />}
            </div>

            <div className={`done-btn ${done.has(step.id) ? 'is-done' : ''}`}>
              {done.has(step.id) ? '🎉 ミッション クリア！' : `あと ${results.filter((c) => !c.optional && !c.ok).length} つ`}
            </div>
          </div>
        </div>

        <div className="concept__pager">
          <button className="chip-btn" disabled={step.id === 1} onClick={() => go(step.id - 1)}>← 前のミッション</button>
          <button className="chip-btn" disabled={step.id === STEPS.length} onClick={() => go(step.id + 1)}>次のミッション →</button>
        </div>
      </section>

      <Checkpoint
        id="/workshop"
        title={`${STEPS.length}つのミッションをすべてクリアしよう`}
        lead="各ミッションはファイルを保存すると自動で判定されます。全部クリアするとハンズオン完了！"
        tasks={STEPS.map((s) => ({ label: <>MISSION {s.id}：{s.title}</>, done: done.has(s.id) }))}
      >
        {STEPS.every((s) => done.has(s.id)) && (
          <div className="complete">
            <div className="complete__emoji">🏆</div>
            <h2>全ミッション クリア！</h2>
            <p>おめでとうございます！ これで React の基本はバッチリです。<br />次は <code>src/pages/</code> に自分だけのページを作ってみよう。</p>
          </div>
        )}
      </Checkpoint>
    </div>
  )
}
