import { useStore } from '../store/useStore'

interface HeaderProps {
  onOpenSettings: () => void
}

export default function Header({ onOpenSettings }: HeaderProps) {
  const { currentCategory, setCurrentCategory } = useStore()

  return (
    <header className="sticky top-0 z-40 ink-gradient border-b-4 border-chinese">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => setCurrentCategory(null)}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-12 h-12 bg-cinnabar rounded-full flex items-center justify-center seal-effect">
              <span className="text-white text-xl font-bold">鉴</span>
            </div>
            <div className="text-left">
              <h1 className="text-xl md:text-2xl font-bold text-imperial font-kai">
                物华三鉴
              </h1>
              <p className="text-xs text-celadon">光·声·磁的匠心交响</p>
            </div>
          </button>

          {/* 导航 */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => setCurrentCategory('light')}
              className={`px-4 py-2 rounded-lg transition-all font-kai ${
                currentCategory === 'light'
                  ? 'bg-imperial/20 text-imperial border-2 border-imperial'
                  : 'text-xuan hover:text-imperial'
              }`}
            >
              光·视觉
            </button>
            <button
              onClick={() => setCurrentCategory('sound')}
              className={`px-4 py-2 rounded-lg transition-all font-kai ${
                currentCategory === 'sound'
                  ? 'bg-celadon/20 text-celadon border-2 border-celadon'
                  : 'text-xuan hover:text-celadon'
              }`}
            >
              声·听觉
            </button>
            <button
              onClick={() => setCurrentCategory('magnetic')}
              className={`px-4 py-2 rounded-lg transition-all font-kai ${
                currentCategory === 'magnetic'
                  ? 'bg-azure/20 text-azure border-2 border-azure'
                  : 'text-xuan hover:text-azure'
              }`}
            >
              磁·立体
            </button>
          </nav>

          {/* 设置按钮 */}
          <button
            onClick={onOpenSettings}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-xuan"
            aria-label="设置"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
