import { useState } from 'react'

// 学習記録（見たページ・クリアしたミッション）を消して最初からにする
function resetProgress() {
  localStorage.removeItem('fs-checks')
  localStorage.removeItem('fs-done')
  localStorage.removeItem('fs-visited')
  window.location.hash = '#/'
  window.location.reload()
}

export default function Sidebar({ routes, current, passed, open, onClose }) {
  const [confirming, setConfirming] = useState(false)
  const targets = routes.filter((r) => r.checkpoint)
  const cleared = targets.filter((r) => passed.has(r.path)).length
  const progress = Math.round((cleared / targets.length) * 100)

  return (
    <>
      <div className={`scrim ${open ? 'is-open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <a href="#/" className="brand" onClick={onClose}>
          <span className="brand__logo">
            <svg viewBox="-11.5 -10.23 23 20.46" aria-hidden="true">
              <circle r="2.05" fill="currentColor" />
              <g stroke="currentColor" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
          </span>
          <span>
            <strong>Frontend Study</strong>
            <small>ゼロからわかるフロントエンド</small>
          </span>
        </a>

        <nav className="nav">
          {routes.map((r) => (
            <a
              key={r.path}
              href={`#${r.path}`}
              onClick={onClose}
              className={`nav__item ${current === r.path ? 'is-active' : ''}`}
            >
              <span className="nav__num">{r.num}</span>
              <span className="nav__label">
                {r.label}
                <small>{r.sub}</small>
              </span>
              {r.checkpoint && (
                <span className={`nav__check ${passed.has(r.path) ? 'is-done' : ''}`}>
                  {passed.has(r.path) ? '✓' : ''}
                </span>
              )}
            </a>
          ))}
        </nav>

        <div className="progress">
          <div className="progress__head">
            <span>チェックポイント</span>
            <strong>{cleared} / {targets.length}</strong>
          </div>
          <div className="progress__track">
            <div className="progress__fill" style={{ width: `${progress}%` }} />
          </div>
          {confirming ? (
            <div className="progress__confirm">
              <span>記録を消しますか？</span>
              <button className="progress__btn progress__btn--danger" onClick={resetProgress}>消す</button>
              <button className="progress__btn" onClick={() => setConfirming(false)}>やめる</button>
            </div>
          ) : (
            <button className="progress__reset" onClick={() => setConfirming(true)}>↺ 進み具合をリセット</button>
          )}
        </div>

        <div className="sidebar__foot">
          <code>localhost:5173</code>
          <span className="live-dot" /> dev server
        </div>
      </aside>
    </>
  )
}
