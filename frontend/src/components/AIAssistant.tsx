import { useState, useRef, useEffect } from 'react'
import { useStore } from '../store/useStore'

interface AIAssistantProps {
  onClose: () => void
}

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function AIAssistant({ onClose }: AIAssistantProps) {
  const { settings } = useStore()
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '您好！我是您的艺术鉴赏助手。我可以帮您解答关于中国古典艺术的问题，包括绘画、书法、篆刻、古琴、戏曲、诗词、陶瓷、雕塑、建筑等方面的知识。请问有什么可以帮助您的？'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    if (!settings.qianwenApiKey) {
      alert('请先在设置中配置千问API Key')
      return
    }

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          apiKey: settings.qianwenApiKey,
        }),
      })

      if (!response.ok) {
        throw new Error('API请求失败')
      }

      const data = await response.json()
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message,
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('AI请求失败:', error)
      const errorMessage: Message = {
        role: 'assistant',
        content: '抱歉，我遇到了一些问题。请检查您的API Key是否正确，或稍后再试。',
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end p-4 md:p-8">
      <div className="w-full md:w-96 h-[600px] bg-xuan rounded-2xl border-4 border-chinese shadow-2xl flex flex-col">
        {/* 标题栏 */}
        <div className="flex items-center justify-between p-4 border-b-2 border-cinnabar/30">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cinnabar rounded-full flex items-center justify-center seal-effect">
              <span className="text-white text-sm font-bold">鉴</span>
            </div>
            <h3 className="text-lg font-bold text-ink font-kai">艺术鉴赏助手</h3>
          </div>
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

        {/* 消息列表 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.role === 'user'
                    ? 'bg-cinnabar/20 text-ink border-2 border-cinnabar/30'
                    : 'bg-celadon/20 text-ink border-2 border-celadon/30'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-celadon/20 text-ink border-2 border-celadon/30 p-3 rounded-lg">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-celadon rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-celadon rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-celadon rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* 输入框 */}
        <div className="p-4 border-t-2 border-cinnabar/30">
          <div className="flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="请输入您的问题..."
              className="flex-1 px-3 py-2 border-2 border-celadon/30 rounded-lg focus:border-celadon focus:outline-none bg-white/50 resize-none"
              rows={2}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="px-4 py-2 bg-cinnabar text-white rounded-lg hover:bg-cinnabar/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed seal-effect"
            >
              发送
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
