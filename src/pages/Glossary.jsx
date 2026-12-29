import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'

const CATS = {
  web: { label: 'Web の基本', color: 'violet' },
  react: { label: 'React', color: 'cyan' },
  tool: { label: '開発ツール', color: 'yellow' },
  docker: { label: 'Docker', color: 'pink' },
}

const TERMS = [
  { term: 'HTML', yomi: 'えいちてぃーえむえる', cat: 'web', desc: 'Webページの骨組みを作る言語。見出し・段落・ボタンなど「何があるか」を書く。' },
  { term: 'CSS', yomi: 'しーえすえす', cat: 'web', desc: 'Webページの見た目を整える言語。色・大きさ・配置・アニメーションなどを指定する。' },
  { term: 'JavaScript', yomi: 'じゃばすくりぷと', cat: 'web', desc: 'Webページに動きをつけるプログラミング言語。ブラウザの中で動く。Java とは別物。' },
  { term: 'ブラウザ', yomi: 'ぶらうざ', cat: 'web', desc: 'Chrome・Safari・Edge など。HTML/CSS/JS を読み込んで画面に描く「表示ソフト」。' },
  { term: 'localhost', yomi: 'ろーかるほすと', cat: 'web', desc: '「自分のPC」を指す特別な住所。localhost:5173 は自分のPCの5173番ポートのこと。' },
  { term: 'ポート', yomi: 'ぽーと', cat: 'web', desc: '1台のPCの中にある「窓口番号」。Vite は 5173 番の窓口で待っている。' },
  { term: 'React', yomi: 'りあくと', cat: 'react', desc: 'Meta社が作った、画面を「部品の組み合わせ」で作るための JavaScript ライブラリ。' },
  { term: 'コンポーネント', yomi: 'こんぽーねんと', cat: 'react', desc: '画面の「部品」。1つのファイルに1つ書くことが多い。名前は大文字で始める。' },
  { term: 'JSX', yomi: 'じぇーえすえっくす', cat: 'react', desc: 'JavaScript の中に HTML のような見た目で書ける記法。{ } で JS の値を埋め込める。' },
  { term: 'state', yomi: 'すてーと', cat: 'react', desc: 'コンポーネントが自分で覚えている値。set関数で変えると画面が自動で描き直される。' },
  { term: 'Node.js', yomi: 'のーどじぇーえす', cat: 'tool', desc: 'ブラウザの外で JavaScript を動かすための実行環境。Vite や npm はこの上で動く。' },
  { term: 'npm', yomi: 'えぬぴーえむ', cat: 'tool', desc: 'JavaScript のライブラリを配っている倉庫と、それを取ってくるコマンド。npm install で入れる。' },
  { term: 'package.json', yomi: 'ぱっけーじじぇいそん', cat: 'tool', desc: 'プロジェクトの設定ファイル。使うライブラリと npm run 〇〇 のコマンドが書いてある。' },
  { term: 'node_modules', yomi: 'のーどもじゅーるず', cat: 'tool', desc: 'npm install でダウンロードしたライブラリの置き場。巨大なので Git には含めない。' },
  { term: 'Vite', yomi: 'ゔぃーと', cat: 'tool', desc: '高速な開発サーバー兼ビルドツール。フランス語で「速い」という意味。' },
  { term: 'HMR', yomi: 'えいちえむあーる', cat: 'tool', desc: 'Hot Module Replacement。保存したファイルだけを差し替えて、ページを再読み込みせずに即反映する仕組み。' },
  { term: 'ビルド', yomi: 'びるど', cat: 'tool', desc: '開発用のコードを、本番公開用に変換・圧縮すること。npm run build で dist/ に出力される。' },
  { term: 'Docker', yomi: 'どっかー', cat: 'docker', desc: 'アプリと実行環境を「コンテナ」という箱に詰めて、どのPCでも同じように動かせる道具。' },
  { term: 'イメージ', yomi: 'いめーじ', cat: 'docker', desc: 'コンテナの「型」。Dockerfile から作られる。クッキーの型のようなもの。' },
  { term: 'コンテナ', yomi: 'こんてな', cat: 'docker', desc: 'イメージから作られた、実際に動いている箱。クッキーそのもの。消しても型から何度でも作れる。' },
  { term: 'Dockerfile', yomi: 'どっかーふぁいる', cat: 'docker', desc: 'イメージの作り方を書いたレシピ。FROM・COPY・RUN などの命令を上から順に実行する。' },
  { term: 'docker compose', yomi: 'どっかーこんぽーず', cat: 'docker', desc: 'docker-compose.yml の設定どおりにコンテナを起動するコマンド。up で起動、down で片付け。' },
  { term: 'ボリューム', yomi: 'ぼりゅーむ', cat: 'docker', desc: 'PCのフォルダをコンテナと共有する仕組み。これのおかげで、PCで保存した変更がコンテナに即届く。' },
]

export default function Glossary() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')

  const filtered = TERMS.filter((t) => {
    const hitCat = cat === 'all' || t.cat === cat
    const k = q.trim().toLowerCase()
    const hitQ = !k || [t.term, t.yomi, t.desc].some((s) => s.toLowerCase().includes(k))
    return hitCat && hitQ
  })

  return (
    <div>
      <PageHeader
        num="06"
        eyebrow="Glossary"
        title="用語集"
        lead="カタカナやアルファベットの用語が多くて大変…そんなときはここで検索。ひらがなの読みでも探せます。"
      />

      <div className="glossary-bar">
        <div className="search">
          <span>🔍</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="例：JSX / こんてな / ポート" />
          {q && <button onClick={() => setQ('')} aria-label="クリア">✕</button>}
        </div>
        <div className="seg seg--wrap">
          <button className={cat === 'all' ? 'is-active' : ''} onClick={() => setCat('all')}>すべて</button>
          {Object.entries(CATS).map(([k, v]) => (
            <button key={k} className={cat === k ? 'is-active' : ''} onClick={() => setCat(k)}>{v.label}</button>
          ))}
        </div>
      </div>

      <p className="muted glossary-count">{filtered.length} 件</p>

      <div className="glossary">
        {filtered.map((t) => (
          <article key={t.term} className={`term term--${CATS[t.cat].color}`}>
            <div className="term__head">
              <h3>{t.term}</h3>
              <span className="term__cat">{CATS[t.cat].label}</span>
            </div>
            <span className="term__yomi">{t.yomi}</span>
            <p>{t.desc}</p>
          </article>
        ))}
        {filtered.length === 0 && <div className="empty-hint">見つかりませんでした 🥲 別の言葉で探してみよう</div>}
      </div>
    </div>
  )
}
