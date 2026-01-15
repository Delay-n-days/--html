import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { 
  Home, Search, Plus, MoreHorizontal, Calendar, 
  TrendingUp, TrendingDown, DollarSign, ShoppingCart,
  Eye, Download, Filter, RefreshCw
} from 'lucide-react'

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedItems, setSelectedItems] = useState([])

  // 模拟订单数据
  const orders = [
    { id: '#ORD-001', customer: '张三', product: 'MacBook Pro', amount: 12999, status: 'completed', date: '2024-01-15' },
    { id: '#ORD-002', customer: '李四', product: 'iPhone 15 Pro', amount: 8999, status: 'pending', date: '2024-01-14' },
    { id: '#ORD-003', customer: '王五', product: 'AirPods Pro', amount: 1899, status: 'shipped', date: '2024-01-14' },
    { id: '#ORD-004', customer: '赵六', product: 'iPad Air', amount: 4599, status: 'completed', date: '2024-01-13' },
    { id: '#ORD-005', customer: '钱七', product: 'Apple Watch', amount: 2999, status: 'cancelled', date: '2024-01-13' },
  ]

  // 模拟项目数据
  const projects = [
    { name: '网站重构', progress: 75, team: ['张', '李', '王'], deadline: '3天后' },
    { name: 'APP开发', progress: 45, team: ['赵', '钱'], deadline: '1周后' },
    { name: '数据迁移', progress: 90, team: ['孙', '周', '吴', '郑'], deadline: '今天' },
    { name: '用户调研', progress: 30, team: ['王'], deadline: '2周后' },
  ]

  const getStatusBadge = (status) => {
    const config = {
      completed: { variant: 'default', text: '已完成' },
      pending: { variant: 'secondary', text: '待处理' },
      shipped: { variant: 'outline', text: '配送中' },
      cancelled: { variant: 'destructive', text: '已取消' },
    }
    const { variant, text } = config[status] || { variant: 'outline', text: status }
    return <Badge variant={variant}>{text}</Badge>
  }

  const toggleItem = (id) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <header className="border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <nav className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Home className="w-4 h-4 mr-2" />
                首页
              </Button>
            </Link>
            <Link to="/forms">
              <Button variant="ghost" size="sm">表单组件</Button>
            </Link>
            <Link to="/components">
              <Button variant="ghost" size="sm">组件展示</Button>
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="搜索..." 
                className="pl-10 w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              新建
            </Button>
          </div>
        </div>
      </header>

      <main className="p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">📊 数据面板</h1>

          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">总收入</p>
                    <p className="text-2xl font-bold">¥128,430</p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div className="flex items-center mt-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +20.1% 较上月
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">订单数</p>
                    <p className="text-2xl font-bold">1,234</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <ShoppingCart className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div className="flex items-center mt-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +12.5% 较上月
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">访问量</p>
                    <p className="text-2xl font-bold">45.2K</p>
                  </div>
                  <div className="p-3 bg-purple-100 rounded-full">
                    <Eye className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <div className="flex items-center mt-2 text-sm text-red-600">
                  <TrendingDown className="w-4 h-4 mr-1" />
                  -3.2% 较上月
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">下载量</p>
                    <p className="text-2xl font-bold">8,901</p>
                  </div>
                  <div className="p-3 bg-orange-100 rounded-full">
                    <Download className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <div className="flex items-center mt-2 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  +8.7% 较上月
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* 订单列表 */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>最近订单</CardTitle>
                    <CardDescription>查看和管理最新的订单</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      筛选
                    </Button>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all">
                  <TabsList>
                    <TabsTrigger value="all">全部</TabsTrigger>
                    <TabsTrigger value="pending">待处理</TabsTrigger>
                    <TabsTrigger value="completed">已完成</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all" className="mt-4">
                    <div className="space-y-3">
                      {orders.map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors">
                          <div className="flex items-center gap-3">
                            <Checkbox 
                              checked={selectedItems.includes(order.id)}
                              onCheckedChange={() => toggleItem(order.id)}
                            />
                            <div>
                              <p className="font-medium text-sm">{order.id}</p>
                              <p className="text-xs text-muted-foreground">{order.customer} · {order.product}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-medium">¥{order.amount.toLocaleString()}</span>
                            {getStatusBadge(order.status)}
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    {selectedItems.length > 0 && (
                      <div className="mt-4 p-3 bg-muted rounded-lg flex items-center justify-between">
                        <span className="text-sm">已选择 {selectedItems.length} 项</span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">批量导出</Button>
                          <Button size="sm" variant="destructive">批量删除</Button>
                        </div>
                      </div>
                    )}
                  </TabsContent>
                  <TabsContent value="pending" className="mt-4">
                    <div className="text-center py-8 text-muted-foreground">
                      筛选待处理订单...
                    </div>
                  </TabsContent>
                  <TabsContent value="completed" className="mt-4">
                    <div className="text-center py-8 text-muted-foreground">
                      筛选已完成订单...
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* 项目进度 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  项目进度
                </CardTitle>
                <CardDescription>当前活跃项目概览</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {projects.map((project, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{project.name}</span>
                        <span className="text-xs text-muted-foreground">{project.deadline}</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                      <div className="flex items-center justify-between">
                        <div className="flex -space-x-2">
                          {project.team.map((member, i) => (
                            <Avatar key={i} className="w-6 h-6 border-2 border-background">
                              <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                                {member}
                              </AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">{project.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
