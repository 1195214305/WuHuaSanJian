import { useState } from 'react'
import { useStore } from '../../store/useStore'

export default function MagneticModule() {
  const { setCurrentCategory } = useStore()
  const [selectedArt, setSelectedArt] = useState<string | null>(null)

  const artworks = [
    {
      id: 'ceramic-1',
      title: '青花瓷瓶',
      artist: '景德镇名窑',
      dynasty: '明代',
      type: '陶瓷',
      description: '青花瓷是中国瓷器的代表，以钴料在瓷胎上绘制纹饰，再施透明釉高温烧制而成。青花发色青翠，纹饰清晰，具有极高的艺术价值。',
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800',
      model3d: 'https://example.com/models/qinghua.glb',
    },
    {
      id: 'sculpture-1',
      title: '石狮',
      artist: '民间石匠',
      dynasty: '清代',
      type: '雕塑',
      description: '石狮是中国传统建筑中常见的装饰物，象征权力与尊严。雕刻工艺精湛，线条流畅，形态威武，体现了中国传统雕塑艺术的精髓。',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
      model3d: 'https://example.com/models/shishi.glb',
    },
    {
      id: 'architecture-1',
      title: '斗拱结构',
      artist: '古代工匠',
      dynasty: '唐代',
      type: '建筑',
      description: '斗拱是中国古代建筑特有的结构形式，由方形的斗、升和矩形的拱、昂组成。它不仅具有支撑作用，还具有装饰功能，是中国古建筑的精华。',
      image: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800',
      model3d: 'https://example.com/models/dougong.glb',
    },
  ]

  return (
    <div className="space-y-8">
      {/* 返回按钮 */}
      <button
        onClick={() => setCurrentCategory(null)}
        className="flex items-center gap-2 text-ink/70 hover:text-azure transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        返回首页
      </button>

      {/* 标题 */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-ink font-kai mb-4">磁·立体艺术</h2>
        <p className="text-ink/70">感受陶瓷、雕塑、建筑的立体之妙</p>
      </div>

      {/* 作品网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map((artwork) => (
          <div
            key={artwork.id}
            className="group cursor-pointer"
            onClick={() => setSelectedArt(artwork.id)}
          >
            <div className="relative overflow-hidden rounded-2xl border-4 border-azure/30 hover:border-azure transition-all hover:scale-105 hover:shadow-2xl">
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
                {/* 3D图标覆盖层 */}
                <div className="absolute inset-0 flex items-center justify-center bg-ink/30 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-azure rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* 信息 */}
              <div className="p-6 bg-xuan/95 backdrop-blur-sm">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-ink font-kai">{artwork.title}</h3>
                  <span className="px-3 py-1 bg-azure/20 text-azure text-xs rounded-full">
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
                    className="w-full rounded-xl border-4 border-azure/30"
                  />

                  {/* 3D模型查看器 */}
                  <div className="p-4 bg-azure/10 rounded-xl border-2 border-azure/30">
                    <p className="text-sm text-ink/70 mb-2">3D模型查看（示例）</p>
                    <div className="aspect-video bg-ink/5 rounded-lg flex items-center justify-center border-2 border-azure/20">
                      <div className="text-center">
                        <svg className="w-16 h-16 text-azure mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                        </svg>
                        <p className="text-sm text-ink/60">3D模型查看器</p>
                        <p className="text-xs text-ink/40 mt-1">拖拽旋转 · 滚轮缩放</p>
                      </div>
                    </div>
                    <p className="text-xs text-ink/50 mt-2">注：实际部署时需要集成Three.js或其他3D库</p>
                  </div>

                  {/* 详细信息 */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-3xl font-bold text-ink font-kai">{artwork.title}</h3>
                      <span className="px-4 py-2 bg-azure/20 text-azure rounded-full">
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
