import { useState } from 'react'
import { useStore } from '../../store/useStore'

export default function SoundModule() {
  const { setCurrentCategory } = useStore()
  const [selectedArt, setSelectedArt] = useState<string | null>(null)

  const artworks = [
    {
      id: 'guqin-1',
      title: '流水',
      artist: '古琴名曲',
      dynasty: '春秋时期',
      type: '古琴',
      description: '中国古琴十大名曲之一，相传为伯牙所作。乐曲描绘了流水的各种形态，从涓涓细流到波涛汹涌，展现了古琴音乐的深邃意境。',
      audioUrl: 'https://example.com/guqin-liushui.mp3',
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800',
    },
    {
      id: 'opera-1',
      title: '贵妃醉酒',
      artist: '梅兰芳',
      dynasty: '京剧经典',
      type: '戏曲',
      description: '京剧四大名旦梅兰芳的代表作，讲述杨贵妃在百花亭醉酒的故事。唱腔优美，身段婀娜，是京剧旦角艺术的巅峰之作。',
      audioUrl: 'https://example.com/guifei-zuijiu.mp3',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    },
    {
      id: 'poetry-1',
      title: '春江花月夜',
      artist: '张若虚',
      dynasty: '唐代',
      type: '诗词吟诵',
      description: '被誉为"孤篇压全唐"的千古名篇。全诗以春、江、花、月、夜五字为主题，描绘了春江月夜的美景，抒发了游子思妇的离愁别绪。',
      audioUrl: 'https://example.com/chunjiang-huayueye.mp3',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    },
  ]

  return (
    <div className="space-y-8">
      {/* 返回按钮 */}
      <button
        onClick={() => setCurrentCategory(null)}
        className="flex items-center gap-2 text-ink/70 hover:text-celadon transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回首页
      </button>

      {/* 标题 */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-ink font-kai mb-4">声·听觉艺术</h2>
        <p className="text-ink/70">聆听古琴、戏曲、诗词吟诵的听觉之雅</p>
      </div>

      {/* 作品网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map((artwork) => (
          <div
            key={artwork.id}
            className="group cursor-pointer"
            onClick={() => setSelectedArt(artwork.id)}
          >
            <div className="relative overflow-hidden rounded-2xl border-4 border-celadon/30 hover:border-celadon transition-all hover:scale-105 hover:shadow-2xl">
              {/* 装饰角 */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cinnabar rounded-tl-lg z-10"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cinnabar rounded-br-lg z-10"></div>

              {/* 图片 */}
              <div className="aspect-[4/3] overflow-hidden bg-ink/5 relative">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* 播放图标覆盖层 */}
                <div className="absolute inset-0 flex items-center justify-center bg-ink/30 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-celadon rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* 信息 */}
              <div className="p-6 bg-xuan/95 backdrop-blur-sm">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-ink font-kai">{artwork.title}</h3>
                  <span className="px-3 py-1 bg-celadon/20 text-celadon text-xs rounded-full">
                    {artwork.type}
                  </span>
                </div>
                <p className="text-sm text-ink/60 mb-3">
                  {artwork.artist} · {artwork.dynasty}
                </p>
                <p className="text-sm text-ink/70 line-clamp-3 leading-relaxed">
                  {artwork.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 详情弹窗 */}
      {selectedArt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-sm"
          onClick={() => setSelectedArt(null)}
        >
          <div
            className="w-full max-w-4xl bg-xuan rounded-2xl border-4 border-chinese p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {artworks
              .filter((a) => a.id === selectedArt)
              .map((artwork) => (
                <div key={artwork.id} className="space-y-6">
                  {/* 关闭按钮 */}
                  <button
                    onClick={() => setSelectedArt(null)}
                    className="float-right w-8 h-8 rounded-full hover:bg-ink/10 transition-colors flex items-center justify-center"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>

                  {/* 图片 */}
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full rounded-xl border-4 border-celadon/30"
                  />

                  {/* 音频播放器 */}
                  <div className="p-4 bg-celadon/10 rounded-xl border-2 border-celadon/30">
                    <p className="text-sm text-ink/70 mb-2">音频播放（示例）</p>
                    <div className="flex items-center gap-4">
                      <button className="w-12 h-12 bg-celadon rounded-full flex items-center justify-center hover:bg-celadon/80 transition-colors">
                        <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </button>
                      <div className="flex-1 h-2 bg-celadon/20 rounded-full overflow-hidden">
                        <div className="h-full w-0 bg-celadon rounded-full"></div>
                      </div>
                      <span className="text-sm text-ink/60">0:00 / 3:45</span>
                    </div>
                    <p className="text-xs text-ink/50 mt-2">注：实际部署时需要配置真实音频文件</p>
                  </div>

                  {/* 详细信息 */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-3xl font-bold text-ink font-kai">{artwork.title}</h3>
                      <span className="px-4 py-2 bg-celadon/20 text-celadon rounded-full">
                        {artwork.type}
                      </span>
                    </div>
                    <p className="text-lg text-ink/70">
                      {artwork.artist} · {artwork.dynasty}
                    </p>
                    <p className="text-ink/80 leading-relaxed">{artwork.description}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
