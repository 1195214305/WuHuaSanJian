import { useState } from 'react'
import { useStore } from './store/useStore'
import Header from './components/Header'
import Hero from './components/Hero'
import ArtSelector from './components/ArtSelector'
import LightModule from './components/art/LightModule'
import SoundModule from './components/art/SoundModule'
import MagneticModule from './components/art/MagneticModule'
import AIAssistant from './components/AIAssistant'
import SettingsModal from './components/SettingsModal'
import Footer from './components/Footer'

function App() {
  const { currentCategory } = useStore()
  const [showSettings, setShowSettings] = useState(false)
  const [showAI, setShowAI] = useState(false)

  return (
    <div className="min-h-screen paper-texture">
      <Header onOpenSettings={() => setShowSettings(true)} />

      <main className="container mx-auto px-4 py-8">
        {!currentCategory && (
          <>
            <Hero />
            <ArtSelector />
          </>
        )}

        {currentCategory === 'light' && <LightModule />}
        {currentCategory === 'sound' && <SoundModule />}
        {currentCategory === 'magnetic' && <MagneticModule />}
      </main>

      <Footer />

      {/* AI助手按钮 */}
      {!showAI && (
        <button
          onClick={() => setShowAI(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-cinnabar text-white rounded-full shadow-lg hover:scale-110 transition-transform seal-effect z-50"
          aria-label="打开AI艺术鉴赏助手"
        >
          <span className="text-2xl">鉴</span>
        </button>
      )}

      {/* 设置弹窗 */}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}

      {/* AI助手弹窗 */}
      {showAI && <AIAssistant onClose={() => setShowAI(false)} />}
    </div>
  )
}

export default App
