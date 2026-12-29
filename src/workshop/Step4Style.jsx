// ===================================================
// 🎯 ミッション4：CSS で見た目を変えよう
// ---------------------------------------------------
// このファイルではなく「workshop.css」を編集します！
// 1. --ws-accent の色を好きな色に変えてみよう
// 2. --ws-radius を 0px や 40px にして角の丸さを変えよう
// 3. .ws-showcase h2 の font-size を変えてみよう
// ===================================================

export default function StyleShowcase() {
  return (
    <div className="ws-showcase">
      <span className="ws-showcase__tag">NEW</span>
      <h2>マイ・ポートフォリオ</h2>
      <p>CSS の変数を変えるだけで、全体の雰囲気が変わります。</p>
      <div className="ws-showcase__buttons">
        <button className="ws-btn">メインボタン</button>
        <button className="ws-btn ws-btn--outline">サブボタン</button>
      </div>
    </div>
  )
}
