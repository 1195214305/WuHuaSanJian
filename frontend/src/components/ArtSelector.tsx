import { useStore } from '../store/useStore'

export default function ArtSelector() {
  const { setCurrentCategory } = useStore()

  const categories = [
    {
      id: 'light' as const,
      title: '光·视觉艺术',
      subtitle: 'Visual Arts',
      description: '探索中国绘画、书法、篆刻的视觉之美',
      color: 'imperial',
      borderColor: 'border-imperial',
      bgColor: 'bg-imperial/10',
      hoverBg: 'hover:bg-imperial/20',
      icon: '🎨',
      examples: ['山水画', '行书', '印章']
    },
    {
      id: 'sound' as const,
      title: '声·听觉艺术',
      subtitle: 'Auditory Arts',
      description: '聆听古琴、戏曲、诗词吟诵的听觉之雅',
      color: 'celadon',
      borderColor: 'border-celadon',
      bgColor: 'bg-celadon/10',
      hoverBg: 'hover:bg-celadon/20',
      icon: '🎵',
      examples: ['古琴曲', '京剧', '唐诗宋词']
    },
    {
      id: 'magnetic' as const,
      title: '磁·立体艺术',
      subtitle: 'Sculptural Arts',
      description: '感受陶瓷、雕塑、建筑的立体之妙',
      color: 'azure',
      borderColor: 'border-azure',
      bgColor: 'bg-azure/10',
      hoverBg: 'hover:bg-azure/20',
      icon: '🏛️',
      examples: ['青花瓷', '石雕', '斗拱']
    }
  ]

  return (
    <section className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setCurrentCategory(category.id)}
            className={`group relative p-8 rounded-2xl border-4 ${category.borderColor} ${category.bgColor} ${category.hoverBg} transition-all hover:scale-105 hover:shadow-2xl text-left`}
          >
            {/* 装饰角 */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cinnabar rounded-tl-lg"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cinnabar rounded-br-lg"></div>

            {/* 图标 */}
            <div className="text-5xl mb-4">{category.icon}</div>

            {/* 标题 */}
            <h3 className="text-2xl font-bold mb-2 font-kai text-ink">
              {category.title}
            </h3>
            <p className="text-sm text-ink/50 mb-4">{category.subtitle}</p>

            {/* 描述 */}
            <p className="text-ink/70 mb-6 leading-relaxed">
              {category.description}
            </p>

            {/* 示例标签 */}
            <div className="flex flex-wrap gap-2">
              {category.examples.map((example) => (
                <span
                  key={example}
                  className="px-3 py-1 bg-white/50 rounded-full text-xs text-ink/70"
                >
                  {example}
                </span>
              ))}
            </div>

            {/* 进入箭头 */}
            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-6 h-6 text-cinnabar" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
