import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { 
  Home, Users, Settings, Bell, CheckCircle, AlertTriangle, 
  Info, Zap, TrendingUp, Clock, Activity
} from 'lucide-react'

export default function ComponentsPage() {
  const [progress, setProgress] = useState(66)
  const [volume, setVolume] = useState([50])
  const [darkMode, setDarkMode] = useState(false)

  // 模拟用户数据
  const users = [
    { name: '张三', email: 'zhangsan@example.com', role: '管理员', status: 'online' },
    { name: '李四', email: 'lisi@example.com', role: '编辑', status: 'offline' },
    { name: '王五', email: 'wangwu@example.com', role: '用户', status: 'online' },
    { name: '赵六', email: 'zhaoliu@example.com', role: '用户', status: 'away' },
  ]

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-5xl mx-auto">
        {/* 导航 */}
        <nav className="flex items-center gap-4 mb-8">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <Home className="w-4 h-4 mr-2" />
              首页
            </Button>
          </Link>
          <Link to="/forms">
            <Button variant="ghost" size="sm">表单组件</Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">数据面板</Button>
          </Link>
        </nav>

        <h1 className="text-3xl font-bold mb-8">🧩 组件展示</h1>

        {/* Alert 组件 */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>提示信息</AlertTitle>
            <AlertDescription>
              这是一条普通的提示信息，用于向用户展示一般性内容。
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>警告</AlertTitle>
            <AlertDescription>
              这是一条警告信息，请注意相关操作可能产生的影响。
            </AlertDescription>
          </Alert>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Progress & Slider */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                进度与滑块
              </CardTitle>
              <CardDescription>Progress 和 Slider 组件</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>下载进度</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} />
                <div className="flex gap-2 mt-2">
                  <Button size="sm" variant="outline" onClick={() => setProgress(Math.max(0, progress - 10))}>-10</Button>
                  <Button size="sm" variant="outline" onClick={() => setProgress(Math.min(100, progress + 10))}>+10</Button>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>音量控制</span>
                  <span>{volume[0]}%</span>
                </div>
                <Slider 
                  value={volume}
                  onValueChange={setVolume}
                  max={100}
                  step={1}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Switch id="dark" checked={darkMode} onCheckedChange={setDarkMode} />
                  <Label htmlFor="dark">深色模式</Label>
                </div>
                <Badge variant={darkMode ? "default" : "outline"}>
                  {darkMode ? '开启' : '关闭'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Avatar 用户列表 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                用户列表
              </CardTitle>
              <CardDescription>Avatar 和 Badge 组合展示</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{user.role}</Badge>
                      <span className={`w-2 h-2 rounded-full ${
                        user.status === 'online' ? 'bg-green-500' :
                        user.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Accordion */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              常见问题 FAQ
            </CardTitle>
            <CardDescription>使用 Accordion 手风琴组件</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>什么是 shadcn/ui？</AccordionTrigger>
                <AccordionContent>
                  shadcn/ui 是一个可复用的 React 组件集合，基于 Radix UI 和 Tailwind CSS 构建。
                  它不是一个组件库，而是一组可以复制粘贴到项目中的组件代码。
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>为什么选择 shadcn/ui？</AccordionTrigger>
                <AccordionContent>
                  shadcn/ui 提供了高度可定制的组件，你拥有完整的代码所有权。
                  组件设计精美，无障碍性好，并且与 Tailwind CSS 完美集成。
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>如何自定义组件样式？</AccordionTrigger>
                <AccordionContent>
                  由于你拥有组件的源代码，可以直接修改组件文件。
                  使用 Tailwind CSS 的类名来调整样式，或者修改 CSS 变量来改变主题。
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">总用户</p>
                  <p className="text-2xl font-bold">2,350</p>
                </div>
                <Users className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="flex items-center mt-2 text-xs text-green-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12.5%
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">活跃用户</p>
                  <p className="text-2xl font-bold">1,247</p>
                </div>
                <Activity className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="flex items-center mt-2 text-xs text-green-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +8.2%
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">消息数</p>
                  <p className="text-2xl font-bold">12.5K</p>
                </div>
                <Bell className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="flex items-center mt-2 text-xs text-green-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                +23.1%
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">运行时间</p>
                  <p className="text-2xl font-bold">99.9%</p>
                </div>
                <Clock className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="flex items-center mt-2 text-xs">
                <CheckCircle className="w-3 h-3 mr-1 text-green-600" />
                正常
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
