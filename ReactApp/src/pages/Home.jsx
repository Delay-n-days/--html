import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText, Blocks, LayoutDashboard, Sparkles } from 'lucide-react'

function Home() {
  const pages = [
    {
      title: '表单组件',
      description: 'Button, Input, Textarea, Checkbox, Switch, Tabs, Badge 等表单相关组件',
      path: '/forms',
      icon: FileText,
      badge: '12个组件'
    },
    {
      title: '组件展示',
      description: 'Progress, Slider, Avatar, Alert, Accordion 等展示类组件',
      path: '/components',
      icon: Blocks,
      badge: '10个组件'
    },
    {
      title: '数据面板',
      description: '完整的仪表盘示例，包含统计卡片、表格、项目进度等',
      path: '/dashboard',
      icon: LayoutDashboard,
      badge: '综合示例'
    }
  ]

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold">shadcn/ui 组件库</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            基于 Radix UI + Tailwind CSS 构建的精美组件展示
          </p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Badge variant="outline">React 19</Badge>
            <Badge variant="outline">Vite</Badge>
            <Badge variant="outline">Tailwind CSS</Badge>
            <Badge variant="outline">支持 file:// 协议</Badge>
          </div>
        </div>

        {/* 页面卡片 */}
        <div className="grid md:grid-cols-3 gap-6">
          {pages.map((page) => (
            <Link key={page.path} to={page.path}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <page.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                    <Badge>{page.badge}</Badge>
                  </div>
                  <CardTitle className="mt-4">{page.title}</CardTitle>
                  <CardDescription>{page.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    查看详情 →
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* 说明 */}
        <Card className="mt-8">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">✨ 特性</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 使用 HashRouter 支持双击 index.html 直接打开</li>
              <li>• 完全离线运行，无需服务器</li>
              <li>• 包含 15+ 个 shadcn/ui 组件</li>
              <li>• 响应式设计，支持移动端</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Home
