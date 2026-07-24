import { Flower2, Palette, LayoutTemplate, Download, History, Calculator, MousePointer, RotateCw, Save, Layers } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const features = [
  {
    icon: Flower2,
    title: '丰富花材库',
    description: '上百种精选花材，按类型和颜色分类筛选，SVG矢量素材保证高清显示',
  },
  {
    icon: MousePointer,
    title: '拖拽编辑',
    description: '直观的拖拽操作，自由调整花材位置、大小和旋转角度',
  },
  {
    icon: Palette,
    title: '智能配色',
    description: '选择主色调，自动生成互补色、类似色等专业配色方案',
  },
  {
    icon: LayoutTemplate,
    title: '预设模板',
    description: '圆形花束、手捧花、花篮、花盒等多种预设模板一键套用',
  },
  {
    icon: Calculator,
    title: '成本估算',
    description: '自动统计花材数量，实时计算成本，支持自定义单价',
  },
  {
    icon: Download,
    title: '一键导出',
    description: '支持PNG高清图片和PDF文件导出，方便分享和打印',
  },
  {
    icon: History,
    title: '版本管理',
    description: '本地保存多个设计版本，随时恢复查看历史设计',
  },
  {
    icon: RotateCw,
    title: '撤销重做',
    description: '完整的操作历史记录，支持Ctrl+Z/Ctrl+Y快捷键',
  },
  {
    icon: Layers,
    title: '图层管理',
    description: '可视化图层面板，轻松调整元素层级关系',
  },
]

const templates = [
  {
    name: '圆形花束',
    color: 'from-pink-400 to-pink-600',
  },
  {
    name: '手捧花',
    color: 'from-white to-pink-100',
  },
  {
    name: '花篮',
    color: 'from-amber-400 to-amber-600',
  },
  {
    name: '花盒',
    color: 'from-rose-400 to-rose-600',
  },
  {
    name: '桌花',
    color: 'from-purple-400 to-purple-600',
  },
]

export function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
              <Flower2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-800">花艺设计工作台</h1>
              <p className="text-xs text-gray-500">Flower Design Workbench</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/editor')}
            className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-medium hover:from-pink-600 hover:to-pink-700 transition-all shadow-lg shadow-pink-200 hover:shadow-pink-300"
          >
            开始设计
          </button>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-medium mb-6">
            <Flower2 className="w-4 h-4" />
            专业级花艺设计工具
          </div>
          <h2 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
            让每一束花都
            <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              与众不同
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            为花艺师和花卉爱好者打造的可视化设计工具，拖拽式操作、智能配色、成本估算，
            让花艺设计变得简单而富有创意。
          </p>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => navigate('/editor')}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full text-lg font-semibold hover:from-pink-600 hover:to-pink-700 transition-all shadow-xl shadow-pink-200 hover:shadow-pink-300 flex items-center gap-2"
            >
              <Palette className="w-5 h-5" />
              立即开始设计
            </button>
            <div className="flex items-center gap-2 text-gray-500">
              <Save className="w-5 h-5" />
              <span>数据本地保存</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-3 gap-6 mb-20">
          {templates.map((template, idx) => (
            <div
              key={idx}
              className={`aspect-square rounded-3xl bg-gradient-to-br ${template.color} p-8 flex flex-col justify-between hover:scale-105 transition-transform cursor-pointer shadow-xl`}
              onClick={() => navigate('/editor')}
            >
              <div className="w-16 h-16 bg-white/30 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Flower2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-white/80 text-sm">推荐模板</p>
                <h3 className="text-white text-2xl font-bold">{template.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
          强大功能，简单操作
        </h3>
        <div className="grid grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-pink-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">
                {feature.title}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-pink-500 to-purple-500 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            准备好开始您的花艺创作了吗？
          </h3>
          <p className="text-pink-100 text-lg mb-8">
            无需安装，打开浏览器即可使用，所有数据保存在本地
          </p>
          <button
            onClick={() => navigate('/editor')}
            className="px-10 py-4 bg-white text-pink-600 rounded-full text-lg font-semibold hover:bg-pink-50 transition-all shadow-xl"
          >
            开始设计我的花束 →
          </button>
        </div>
      </section>

      <footer className="bg-gray-50 border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center">
              <Flower2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-gray-600">花艺设计工作台</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 Flower Design Workbench. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
