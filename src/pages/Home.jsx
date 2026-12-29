import { useEffect, useState } from 'react'
import CodeBlock from '../components/CodeBlock.jsx'
import Checkpoint from '../components/Checkpoint.jsx'
import { myName, myEmoji } from '../checkpoints/start.js'
import startSrc from '../checkpoints/start.js?raw'

const ROADMAP = [
  { path: '/how', num: '01', icon: '🌐', title: 'Webが映る仕組み', desc: 'URLを打ってから画面が出るまで。HTML・CSS・JSの役割分担をさわって理解。', time: '10分', color: 'violet' },
  { path: '/structure', num: '02', icon: '🗂️', title: 'フォルダ構成を探検', desc: 'このアプリ自身のファイルを1つずつ解説。どこを触ればいいかが分かる。', time: '10分', color: 'cyan' },
  { path: '/anatomy', num: '03', icon: '🔬', title: 'コンポーネント解剖', desc: 'つまみを動かすとコードが光る。Reactの部品が何でできているか一目瞭然。', time: '15分', color: 'pink' },
  { path: '/concepts', num: '04', icon: '🧩', title: 'Reactの基本ワザ', desc: '画面を書く・値をはめこむ・クリックに反応・数を覚える の4つだけ。日本語訳つき。', time: '15分', color: 'yellow' },
  { path: '/workshop', num: '05', icon: '🛠️', title: 'ハンズオン', desc: '実際にファイルを編集→保存→即反映。4つのミッションで手を動かす。', time: '30分', color: 'green' },
  { path: '/glossary', num: '06', icon: '📖', title: '用語集', desc: '「コンテナって何？」「ポートって？」困ったらここで検索。', time: 'いつでも', color: 'violet' },
]

const TYPED = ['ボタン', 'カード', 'カウンター', 'プロフィール', 'Webページ']

function useTyped(words) {
  const [i, setI] = useState(0)
  const [len, setLen] = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const t = setTimeout(
      () => {
        if (!deleting && len < word.length) setLen(len + 1)
        else if (!deleting) setDeleting(true)
        else if (len > 0) setLen(len - 1)
        else {
          setDeleting(false)
          setI(i + 1)
        }
      },
      !deleting && len === word.length ? 1400 : deleting ? 60 : 130,
    )
    return () => clearTimeout(t)
  }, [i, len, deleting, words])
  return words[i % words.length].slice(0, len)
}

const START = `# ① このフォルダに移動
$ cd frontend-study

# ② イメージを作って（build）、起動する（up）
#    初回は数分かかります
$ docker compose up --build

# ③ ブラウザで開く
#    → http://localhost:5173`

export default function Home() {
  const typed = useTyped(TYPED)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__badge">
          <span className="live-dot" /> フロントエンド勉強会 · 未経験者向け
        </div>
        <h1 className="hero__title">
          React で
          <br />
          <span className="hero__typed">{typed}<i className="caret" /></span>
          <br />
          を作ってみよう。
        </h1>
        <p className="hero__lead">
          「フロントエンドって何？」から「自分で画面を作れた！」まで。
          <br />
          さわって・動かして・書き換えて覚える、インタラクティブ教材です。
        </p>
        <div className="hero__cta">
          <a href="#/how" className="btn btn--primary">学習をはじめる →</a>
          <a href="#/workshop" className="btn btn--ghost">いきなりハンズオン</a>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="float-chip float-chip--1">&lt;App /&gt;</div>
          <div className="float-chip float-chip--2">useState()</div>
          <div className="float-chip float-chip--3">onClick</div>
          <div className="float-chip float-chip--4">{'{ JSX }'}</div>
          <div className="stack-card stack-card--html"><b>HTML</b><span>骨組み</span></div>
          <div className="stack-card stack-card--css"><b>CSS</b><span>見た目</span></div>
          <div className="stack-card stack-card--js"><b>JS</b><span>動き</span></div>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>🚀 3ステップで起動</h2>
          <p>必要なのは Docker だけ。Node.js のインストールは不要です。</p>
        </div>
        <div className="grid-2">
          <CodeBlock code={START} filename="ターミナル" lang="sh" />
          <div className="start-notes">
            <div className="start-note">
              <span className="start-note__n">1</span>
              <div>
                <strong>Docker Desktop を起動しておく</strong>
                <p>クジラのアイコンが動いていればOK。</p>
              </div>
            </div>
            <div className="start-note">
              <span className="start-note__n">2</span>
              <div>
                <strong><code>docker compose up --build</code> を実行</strong>
                <p>Dockerfile をもとにイメージを作り（build）、コンテナを起動（up）します。「<code>Local: http://localhost:5173</code>」と出たら準備完了。</p>
              </div>
            </div>
            <div className="start-note">
              <span className="start-note__n">3</span>
              <div>
                <strong>エディタで <code>src/</code> を開く</strong>
                <p>ファイルを保存すると、ブラウザが自動で更新されます。</p>
              </div>
            </div>
            <div className="start-note start-note--muted">
              <span className="start-note__n">■</span>
              <div>
                <strong>終わるときは <kbd>Ctrl</kbd> + <kbd>C</kbd></strong>
                <p>片付けは <code>docker compose down</code></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Checkpoint
        id="/"
        title="エディタで書き換えて、画面を変えてみよう"
        lead="起動できたら、エディタで src/checkpoints/start.js を開いて '' の中に書き込み、保存してください。保存した瞬間に下の画面が変わればOK！"
        tasks={[
          { label: <>myName に<b>あなたの名前</b>を書いて保存する</>, done: myName.trim() !== '' },
          { label: <>myEmoji に<b>好きな絵文字</b>を書いて保存する</>, done: myEmoji.trim() !== '' },
        ]}
      >
        <div className="grid-2 grid-2--top">
          <CodeBlock code={startSrc} filename="src/checkpoints/start.js" />
          <div className="cp-welcome">
            <span className="cp-welcome__emoji">{myEmoji.trim() || '❔'}</span>
            <p>ようこそ、</p>
            <strong>{myName.trim() || '＿＿＿'} さん</strong>
          </div>
        </div>
      </Checkpoint>

      <section className="section">
        <div className="section__head">
          <h2>🗺️ 学習ロードマップ</h2>
          <p>上から順番に進むのがおすすめ。合計およそ 90 分です。</p>
        </div>
        <div className="roadmap">
          {ROADMAP.map((item) => (
            <a key={item.path} href={`#${item.path}`} className={`road-card road-card--${item.color}`}>
              <div className="road-card__top">
                <span className="road-card__icon">{item.icon}</span>
                <span className="road-card__num">{item.num}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <span className="road-card__time">⏱ {item.time}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="meta-banner">
          <div className="meta-banner__icon">🪞</div>
          <div>
            <h3>実はこのアプリ自体が「教材」です</h3>
            <p>
              いま見ている画面は <code>src/pages/Home.jsx</code> というファイルから作られています。
              エディタで開いて、上の「を作ってみよう。」の文字を書き換えて保存してみてください。
              一瞬で画面が変わるはず — これが <strong>HMR（ホットリロード）</strong> です。
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
