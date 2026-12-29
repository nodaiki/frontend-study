// ===================================================
// 🎯 チェックポイント 03：カードを書き換えよう
// ---------------------------------------------------
// 1. <h2> の「たろう」を自分の名前に変える
// 2. <p> の「よろしくね！」を好きなひとことに変える
// 3. 絵文字 🐱 を好きなものに変える
// 書き換えたら保存（⌘+S / Ctrl+S）！
// ===================================================
import { useState } from 'react'

export default function MemberCard() {
  const [likes, setLikes] = useState(0)

  return (
    <div className="member-card">
      <span className="member-card__emoji">🐱</span>
      <h2>たろう</h2>
      <p>よろしくね！</p>
      <button onClick={() => setLikes(likes + 1)}>
        ♥ {likes}
      </button>
    </div>
  )
}
