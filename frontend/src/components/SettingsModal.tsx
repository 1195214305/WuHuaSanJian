import { useState } from 'react'
import { useStore } from '../store/useStore'

interface SettingsModalProps {
  onClose: () => void
}

export default function SettingsModal({ onClose }: SettingsModalProps) {
  const { settings, setSettings } = useStore()
  const [apiKey, setApiKey] = useState(settings.qianwenApiKey)

  const handleSave = () => {
    setSettings({ qianwenApiKey: apiKey })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-xuan rounded-2xl border-4 border-chinese p-6 shadow-2xl">
        {/* 标题 */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-ink font-kai">设置</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-ink/10 transition-colors flex items-center justify-center"
            aria-label="关闭"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* API Key 输入 */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink mb-2">
              千问 API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="请输入您的千问API Key"
              className="w-full px-4 py-3 border-2 border-celadon/30 rounded-lg focus:border-celadon focus:outline-none bg-white/50"
            />
            <p className="mt-2 text-xs text-ink/60">
              用于AI艺术鉴赏助手功能。您可以在
              <a
                href="https://dashscope.console.aliyun.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-azure hover:underline mx-1"
              >
                阿里云控制台
              </a>
              获取API Key
            </p>
          </div>

          {/* 按钮 */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 border-2 border-ink/20 rounded-lg hover:bg-ink/5 transition-colors"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-3 bg-cinnabar text-white rounded-lg hover:bg-cinnabar/90 transition-colors seal-effect"
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
