// サイドバーに並ぶページの一覧
// ページを増やしたいときは、ここに 1 行追加するだけ！
// checkpoint: true のページは、チェックポイントをクリアすると進捗に数えられる
import Home from './pages/Home.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Structure from './pages/Structure.jsx'
import Anatomy from './pages/Anatomy.jsx'
import Concepts from './pages/Concepts.jsx'
import Workshop from './pages/Workshop.jsx'
import Glossary from './pages/Glossary.jsx'

export const routes = [
  { path: '/', num: '00', label: 'はじめに', sub: 'Getting Started', component: Home, checkpoint: true },
  { path: '/how', num: '01', label: 'Webが映る仕組み', sub: 'How the Web Works', component: HowItWorks, checkpoint: true },
  { path: '/structure', num: '02', label: 'フォルダ構成を探検', sub: 'Project Structure', component: Structure, checkpoint: true },
  { path: '/anatomy', num: '03', label: 'コンポーネント解剖', sub: 'Component Anatomy', component: Anatomy, checkpoint: true },
  { path: '/concepts', num: '04', label: 'Reactの基本ワザ', sub: 'Core Concepts', component: Concepts, checkpoint: true },
  { path: '/workshop', num: '05', label: 'ハンズオン', sub: 'Hands-on Workshop', component: Workshop, checkpoint: true },
  { path: '/glossary', num: '06', label: '用語集', sub: 'Glossary', component: Glossary },
]
