// ===================================================
// 🎯 ミッション3：state でカウンターを作ろう
// ---------------------------------------------------
// いまは「＋1」ボタンしかありません。
// 1. 「−1」ボタンを追加しよう
// 2. 「リセット」ボタン（0に戻す）を追加しよう
// 3. チャレンジ：「＋10」ボタンも作ってみよう
// ===================================================
import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="ws-counter">
      <p className="ws-counter__value">{count}</p>
      <div className="ws-counter__buttons">
        <button onClick={() => setCount(count + 1)}>＋1</button>
        {/* 👇 ここにボタンを追加してみよう */}

      </div>
    </div>
  )
}
