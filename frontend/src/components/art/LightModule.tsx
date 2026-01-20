import { useState } from 'react'
import { useStore } from '../../store/useStore'

export default function LightModule() {
  const { setCurrentCategory } = useStore()
  const [selectedArt, setSelectedArt] = useState<string | null>(null)

  const artworks = [
    {
      id: 'painting-1',
      title: '千里江山图',
      artist: '王希孟',
      dynasty: '北宋',
      type: '山水画',
      description: '中国十大传世名画之一，描绘了祖国的锦绣河山。全卷长11.9米，以青绿山水技法绘制，展现了千里江山的壮丽景色。',
      image: 'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=800',
    },
    {
      id: 'calligraphy-1',
      title: '兰亭集序',
      artist: '王羲之',
      dynasty: '东晋',
      type: '行书',
      description: '被誉为"天下第一行书"，是王羲之的代表作。全文共324字，笔法流畅自然，结构严谨，被历代书法家奉为圭臬。',
      image: 'https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=800',
    },
    {
      id: 'seal-1',
      title: '田黄印章',
      artist: '清代名家',
      dynasty: '清代',
      type: '篆刻',
      description: '田黄石被誉为"石中之王"，质地温润，色泽金黄。篆刻艺术将书法、章法、刀法融为一体，体现了中国传统艺术的精髓。',
      image: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800',
    },
  ]

  return (
    <div className="space-y-8">
      {/* 返回按钮 */}
      <button
        onClick={() => setCurrentCategory(null)}
        className="flex items-center gap-2 text-ink/70 hover:text-cinnabar transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回首页
      </button>

      {/* 标题 */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-ink font-kai mb-4">光·视觉艺术</h2>
        <p className="text-ink/70">探索中国绘画、书法、篆刻的视觉之美</p>
      </div>

      {/* 作品网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map((artwork) => (
          <div
            key={artwork.id}
            className="group cursor-pointer"
            onClick={() => setSelectedArt(artwork.id)}
          >
            <div className="relative overflow-hidden rounded-2xl border-4 border-imperial/30 hover:border-imperial transition-all hover:scale-105 hover:shadow-2xl">
              {/* 装饰角 */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cinnabar rounded-tl-lg z-10"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cinnabar rounded-br-lg z-10"></div>

              {/* 图片 */}
              <div className="aspect-[4/3] overflow-hidden bg-ink/5">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* 信息 */}
              <div className="p-6 bg-xuan/95 backdrop-blur-sm">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-ink font-kai">{artwork.title}</h3>
                  <span className="px-3 py-1 bg-imperial/20 text-imperial text-xs rounded-full">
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
                    className="w-full rounded-xl border-4 border-imperial/30"
                  />

                  {/* 详细信息 */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-3xl font-bold text-ink font-kai">{artwork.title}</h3>
                      <span className="px-4 py-2 bg-imperial/20 text-imperial rounded-full">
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
