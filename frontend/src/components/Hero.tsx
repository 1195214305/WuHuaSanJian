export default function Hero() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        {/* 主标题 */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 font-kai text-ink">
            物华三鉴
          </h1>
          <div className="flex items-center justify-center gap-4 text-2xl md:text-3xl text-cinnabar font-kai">
            <span>光</span>
            <span className="text-celadon">·</span>
            <span>声</span>
            <span className="text-celadon">·</span>
            <span>磁</span>
          </div>
        </div>

        {/* 副标题 */}
        <p className="text-xl md:text-2xl text-ink/70 mb-6 font-kai">
          探索中国古典艺术的匠心交响
        </p>

        {/* 描述 */}
        <div className="max-w-2xl mx-auto space-y-4 text-ink/60">
          <p className="leading-relaxed">
            以"光"观视觉之美，赏绘画书法之韵；
          </p>
          <p className="leading-relaxed">
            以"声"听古韵之雅，品古琴戏曲之魂；
          </p>
          <p className="leading-relaxed">
            以"磁"触立体之形，悟陶瓷雕塑之妙。
          </p>
        </div>

        {/* 装饰元素 */}
        <div className="mt-12 flex justify-center gap-8">
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-cinnabar to-transparent"></div>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-celadon to-transparent"></div>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-azure to-transparent"></div>
        </div>
      </div>
    </section>
  )
}
