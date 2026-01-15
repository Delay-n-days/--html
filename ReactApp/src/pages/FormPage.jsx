import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Mail, Lock, User, Send, Heart, Star, Settings, Home } from 'lucide-react'

export default function FormPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [remember, setRemember] = useState(false)
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* 导航 */}
        <nav className="flex items-center gap-4 mb-8">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <Home className="w-4 h-4 mr-2" />
              首页
            </Button>
          </Link>
          <Link to="/components">
            <Button variant="ghost" size="sm">组件展示</Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">数据面板</Button>
          </Link>
        </nav>

        <h1 className="text-3xl font-bold mb-8">📝 表单组件展示</h1>

        <div className="grid md:grid-cols-2 gap-6">
          {/* 登录卡片 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                用户登录
              </CardTitle>
              <CardDescription>输入您的账号密码登录系统</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">邮箱地址</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="your@email.com" 
                    className="pl-10"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">密码</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="remember" 
                  checked={remember}
                  onCheckedChange={setRemember}
                />
                <Label htmlFor="remember" className="text-sm cursor-pointer">
                  记住我
                </Label>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="link" className="px-0">忘记密码？</Button>
              <Button>登录</Button>
            </CardFooter>
          </Card>

          {/* 消息卡片 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="w-5 h-5" />
                发送消息
              </CardTitle>
              <CardDescription>给我们留言，我们会尽快回复</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="message">消息内容</Label>
                <Textarea 
                  id="message"
                  placeholder="请输入您想说的话..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Switch 
                    id="notify"
                    checked={notifications}
                    onCheckedChange={setNotifications}
                  />
                  <Label htmlFor="notify" className="text-sm cursor-pointer">
                    接收回复通知
                  </Label>
                </div>
                <Badge variant={notifications ? "default" : "secondary"}>
                  {notifications ? '已开启' : '已关闭'}
                </Badge>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full">
                <Send className="w-4 h-4 mr-2" />
                发送消息
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Button 变体展示 */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>🎨 按钮变体</CardTitle>
            <CardDescription>shadcn/ui 提供的各种按钮样式</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="variants">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="variants">样式变体</TabsTrigger>
                <TabsTrigger value="sizes">尺寸</TabsTrigger>
                <TabsTrigger value="icons">图标按钮</TabsTrigger>
              </TabsList>
              <TabsContent value="variants" className="space-y-4 mt-4">
                <div className="flex flex-wrap gap-3">
                  <Button variant="default">Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
              </TabsContent>
              <TabsContent value="sizes" className="space-y-4 mt-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button size="lg">Large</Button>
                  <Button size="default">Default</Button>
                  <Button size="sm">Small</Button>
                  <Button size="icon"><Settings className="w-4 h-4" /></Button>
                </div>
              </TabsContent>
              <TabsContent value="icons" className="space-y-4 mt-4">
                <div className="flex flex-wrap gap-3">
                  <Button><Heart className="w-4 h-4 mr-2" /> 收藏</Button>
                  <Button variant="outline"><Star className="w-4 h-4 mr-2" /> 关注</Button>
                  <Button variant="secondary"><Mail className="w-4 h-4 mr-2" /> 邮件</Button>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Badge 展示 */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>🏷️ 徽章 Badge</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
