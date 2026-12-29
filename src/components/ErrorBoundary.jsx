import { Component } from 'react'

// 子コンポーネントでエラーが起きても、ページ全体が真っ白にならないようにする部品
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidUpdate(prevProps) {
    // コードが書き換わったら（resetKeyが変わったら）もう一度表示を試す
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null })
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="error-box">
          <strong>😵 エラーが発生しました</strong>
          <code>{String(this.state.error.message)}</code>
          <p>コードを見直して保存すると、自動でもう一度表示されます。</p>
        </div>
      )
    }
    return this.props.children
  }
}
