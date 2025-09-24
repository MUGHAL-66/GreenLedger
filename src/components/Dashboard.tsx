import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingDown, 
  TrendingUp, 
  Leaf, 
  Zap, 
  Car, 
  Home, 
  Utensils,
  Award,
  Target,
  Calendar,
  Plus,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const monthlyData = [
  { month: 'Jan', carbon: 2.4, target: 2.0 },
  { month: 'Feb', carbon: 2.1, target: 2.0 },
  { month: 'Mar', carbon: 1.9, target: 2.0 },
  { month: 'Apr', carbon: 1.7, target: 2.0 },
  { month: 'May', carbon: 1.6, target: 2.0 },
  { month: 'Jun', carbon: 1.8, target: 2.0 },
];

const weeklyBreakdown = [
  { category: 'Transportation', value: 45, color: '#2E7D32' },
  { category: 'Energy', value: 30, color: '#66BB6A' },
  { category: 'Food', value: 20, color: '#0D47A1' },
  { category: 'Waste', value: 5, color: '#1565C0' }
];

const recentActivities = [
  {
    id: 1,
    type: 'transport',
    activity: 'Biked to work instead of driving',
    impact: -2.1,
    time: '2 hours ago',
    icon: Car
  },
  {
    id: 2,
    type: 'energy',
    activity: 'Used LED bulbs in living room',
    impact: -0.8,
    time: '1 day ago',
    icon: Zap
  },
  {
    id: 3,
    type: 'food',
    activity: 'Chose vegetarian meal',
    impact: -1.5,
    time: '2 days ago',
    icon: Utensils
  },
  {
    id: 4,
    type: 'home',
    activity: 'Lowered thermostat by 2°F',
    impact: -3.2,
    time: '3 days ago',
    icon: Home
  }
];

const achievements = [
  { id: 1, name: 'Green Commuter', description: 'Biked to work 10 times', progress: 100, total: 10, badge: '🚴' },
  { id: 2, name: 'Energy Saver', description: 'Reduced energy consumption by 20%', progress: 85, total: 20, badge: '⚡' },
  { id: 3, name: 'Waste Warrior', description: 'Zero waste week', progress: 60, total: 7, badge: '♻️' },
  { id: 4, name: 'Plant Pioneer', description: 'Plant-based meals streak', progress: 40, total: 14, badge: '🌱' }
];

export function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  
  const currentCarbonFootprint = 1.8; // tonnes CO2/month
  const targetFootprint = 2.0;
  const reduction = ((targetFootprint - currentCarbonFootprint) / targetFootprint * 100);
  const yearlyProjection = currentCarbonFootprint * 12;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Welcome back, Sarah! 👋</h1>
            <p className="text-muted-foreground">Here's how you're doing with your carbon tracking</p>
          </div>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            <Plus className="w-5 h-5 mr-2" />
            Log New Activity
          </Button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">This Month</p>
                    <p className="text-2xl font-bold text-primary">{currentCarbonFootprint}t CO₂</p>
                    <p className="text-xs text-muted-foreground">vs {targetFootprint}t target</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm">
                    <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-green-500 font-medium">{reduction.toFixed(1)}% below target</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Yearly Projection</p>
                    <p className="text-2xl font-bold">{yearlyProjection.toFixed(1)}t CO₂</p>
                    <p className="text-xs text-muted-foreground">Global avg: 4.8t</p>
                  </div>
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-secondary" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm">
                    <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-green-500 font-medium">62% below global average</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Team Ranking</p>
                    <p className="text-2xl font-bold text-secondary">#2</p>
                    <p className="text-xs text-muted-foreground">out of 12 members</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-center text-sm">
                    <TrendingUp className="w-4 h-4 text-blue-500 mr-1" />
                    <span className="text-blue-500 font-medium">Moved up 2 spots</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Challenges</p>
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-xs text-muted-foreground">2 expiring soon</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <Target className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <Badge variant="outline" className="text-xs">
                    View Challenges
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Carbon Footprint Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Carbon Footprint Trend
                  <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod} className="w-auto">
                    <TabsList className="grid grid-cols-2 w-32">
                      <TabsTrigger value="month" className="text-xs">6M</TabsTrigger>
                      <TabsTrigger value="year" className="text-xs">1Y</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value, name) => [`${value}t CO₂`, name === 'carbon' ? 'Actual' : 'Target']}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="carbon" 
                        stroke="var(--color-primary)" 
                        strokeWidth={3}
                        dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 6 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="target" 
                        stroke="var(--color-secondary)" 
                        strokeDasharray="5 5"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Category Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>This Month's Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={weeklyBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {weeklyBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [`${value}%`, 'Contribution']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {weeklyBreakdown.map((category) => (
                    <div key={category.category} className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: category.color }}
                      ></div>
                      <div>
                        <p className="text-sm font-medium">{category.category}</p>
                        <p className="text-xs text-muted-foreground">{category.value}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Recent Activities
                  <Button variant="ghost" size="sm">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <activity.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{activity.activity}</p>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium text-sm ${activity.impact < 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {activity.impact > 0 ? '+' : ''}{activity.impact} kg CO₂
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {achievements.map((achievement) => (
                    <div key={achievement.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{achievement.badge}</span>
                          <div>
                            <p className="font-medium text-sm">{achievement.name}</p>
                            <p className="text-xs text-muted-foreground">{achievement.description}</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>{Math.round(achievement.progress * achievement.total / 100)}/{achievement.total}</span>
                          <span>{achievement.progress}%</span>
                        </div>
                        <Progress value={achievement.progress} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

      </div>
    </div>
  );
}