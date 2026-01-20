export default function Footer() {
  return (
    <footer className="mt-20 py-8 border-t-4 border-chinese ink-gradient">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* 项目信息 */}
          <div className="text-center md:text-left">
            <p className="text-xuan/70 text-sm mb-2">
              © 2025 物华三鉴 - 探索中国古典艺术之美
            </p>
          </div>

          {/* ESA声明 */}
          <div className="text-center">
            <p className="text-xuan/70 text-sm mb-2">
              本项目由
              <a
                href="https://www.aliyun.com/product/esa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-imperial hover:text-celadon transition-colors mx-1"
              >
                阿里云ESA
              </a>
              提供加速、计算和保护
            </p>
            <a
              href="https://www.aliyun.com/product/esa"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://img.alicdn.com/imgextra/i3/O1CN01H1UU3i1Cti9lYtFrs_!!6000000000139-2-tps-7534-844.png"
                alt="阿里云ESA"
                className="h-8 mx-auto opacity-70 hover:opacity-100 transition-opacity"
              />
            </a>
          </div>

          {/* 装饰元素 */}
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-cinnabar/20 rounded-full flex items-center justify-center">
              <span className="text-cinnabar text-xs">光</span>
            </div>
            <div className="w-8 h-8 bg-celadon/20 rounded-full flex items-center justify-center">
              <span className="text-celadon text-xs">声</span>
            </div>
            <div className="w-8 h-8 bg-azure/20 rounded-full flex items-center justify-center">
              <span className="text-azure text-xs">磁</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
