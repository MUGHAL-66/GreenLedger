import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Video, 
  Calculator, 
  Lightbulb, 
  Leaf, 
  Search,
  Filter,
  Clock,
  Star,
  ExternalLink,
  Download,
  Share,
  Bookmark,
  TrendingUp,
  Users,
  Globe,
  Zap,
  Home,
  Car,
  Utensils,
  Recycle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const articles = [
  {
    id: 1,
    title: '10 Simple Ways to Reduce Your Home Energy Consumption',
    excerpt: 'Discover easy and cost-effective methods to make your home more energy-efficient and lower your carbon footprint.',
    category: 'Energy',
    readTime: 5,
    author: 'Dr. Sarah Chen',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b6af?w=40&h=40&fit=crop&crop=face',
    publishDate: '2 days ago',
    likes: 124,
    bookmarks: 32,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
    tags: ['Home', 'Savings', 'Beginner'],
    featured: true
  },
  {
    id: 2,
    title: 'The Complete Guide to Sustainable Transportation',
    excerpt: 'Learn about eco-friendly transportation options and how to calculate the carbon impact of your daily commute.',
    category: 'Transport',
    readTime: 8,
    author: 'Marcus Rodriguez',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    publishDate: '5 days ago',
    likes: 89,
    bookmarks: 28,
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&h=200&fit=crop',
    tags: ['Transport', 'Urban', 'Intermediate']
  },
  {
    id: 3,
    title: 'Plant-Based Eating: Impact on Climate Change',
    excerpt: 'Understanding the environmental benefits of plant-based diets and practical tips for sustainable eating.',
    category: 'Food',
    readTime: 6,
    author: 'Emily Watson',
    authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    publishDate: '1 week ago',
    likes: 156,
    bookmarks: 45,
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&h=200&fit=crop',
    tags: ['Food', 'Health', 'Intermediate']
  },
  {
    id: 4,
    title: 'Zero Waste Living: A Beginner\'s Journey',
    excerpt: 'Step-by-step guide to reducing household waste and embracing a zero-waste lifestyle.',
    category: 'Waste',
    readTime: 7,
    author: 'James Kim',
    authorAvatar: 'https://images.unsplash.com/photo-1507101105822-7472b28e22ac?w=40&h=40&fit=crop&crop=face',
    publishDate: '2 weeks ago',
    likes: 203,
    bookmarks: 67,
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=300&h=200&fit=crop',
    tags: ['Waste', 'Lifestyle', 'Beginner']
  }
];

const videos = [
  {
    id: 1,
    title: 'Carbon Footprint Basics: What You Need to Know',
    description: 'A comprehensive introduction to understanding and measuring your personal carbon footprint.',
    duration: '12:45',
    views: '15.2k',
    category: 'Education',
    thumbnail: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=300&h=200&fit=crop',
    author: 'GreenLedger Academy'
  },
  {
    id: 2,
    title: 'Home Energy Audit: DIY Guide',
    description: 'Learn how to conduct your own home energy audit to identify areas for improvement.',
    duration: '8:30',
    views: '8.7k',
    category: 'Energy',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
    author: 'Energy Experts'
  },
  {
    id: 3,
    title: 'Sustainable Meal Planning Workshop',
    description: 'Weekly meal planning strategies that reduce food waste and environmental impact.',
    duration: '25:15',
    views: '12.1k',
    category: 'Food',
    thumbnail: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&h=200&fit=crop',
    author: 'Sustainable Chef'
  }
];

const tools = [
  {
    id: 1,
    title: 'Carbon Footprint Calculator',
    description: 'Calculate your personal or household carbon footprint across different categories.',
    category: 'Calculator',
    icon: Calculator,
    color: 'from-blue-500 to-cyan-600',
    features: ['Personal tracking', 'Category breakdown', 'Monthly reports'],
    popular: true
  },
  {
    id: 2,
    title: 'Energy Savings Estimator',
    description: 'Estimate potential energy savings from home improvements and efficiency upgrades.',
    category: 'Energy',
    icon: Zap,
    color: 'from-yellow-500 to-orange-600',
    features: ['Cost analysis', 'ROI calculator', 'Upgrade recommendations']
  },
  {
    id: 3,
    title: 'Transport Impact Tracker',
    description: 'Compare the environmental impact of different transportation options for your routes.',
    category: 'Transport',
    icon: Car,
    color: 'from-green-500 to-emerald-600',
    features: ['Route comparison', 'Cost analysis', 'Time estimates']
  },
  {
    id: 4,
    title: 'Meal Impact Calculator',
    description: 'Discover the carbon footprint of different meals and food choices.',
    category: 'Food',
    icon: Utensils,
    color: 'from-purple-500 to-indigo-600',
    features: ['Recipe analysis', 'Ingredient swaps', 'Nutrition data']
  }
];

const tips = [
  {
    id: 1,
    category: 'Energy',
    tip: 'Switch to LED bulbs to reduce energy consumption by up to 75%',
    impact: 'Save 50-100kg CO₂/year',
    difficulty: 'Easy',
    cost: '$',
    icon: Lightbulb
  },
  {
    id: 2,
    category: 'Transport',
    tip: 'Bike or walk for trips under 2 miles instead of driving',
    impact: 'Save 200-500kg CO₂/year',
    difficulty: 'Medium',
    cost: 'Free',
    icon: Car
  },
  {
    id: 3,
    category: 'Food',
    tip: 'Reduce meat consumption by one day per week',
    impact: 'Save 300kg CO₂/year',
    difficulty: 'Medium',
    cost: 'Save money',
    icon: Utensils
  },
  {
    id: 4,
    category: 'Home',
    tip: 'Lower thermostat by 2°F in winter, raise by 2°F in summer',
    impact: 'Save 200kg CO₂/year',
    difficulty: 'Easy',
    cost: 'Save money',
    icon: Home
  },
  {
    id: 5,
    category: 'Waste',
    tip: 'Start composting kitchen scraps and yard waste',
    impact: 'Save 150kg CO₂/year',
    difficulty: 'Medium',
    cost: '$',
    icon: Recycle
  }
];

export function Resources() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Energy': return Zap;
      case 'Transport': return Car;
      case 'Food': return Utensils;
      case 'Waste': return Recycle;
      case 'Home': return Home;
      default: return BookOpen;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Resources 📚</h1>
            <p className="text-muted-foreground">Learn, calculate, and discover ways to reduce your carbon footprint</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search resources..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="energy">Energy</SelectItem>
                <SelectItem value="transport">Transport</SelectItem>
                <SelectItem value="food">Food</SelectItem>
                <SelectItem value="waste">Waste</SelectItem>
                <SelectItem value="home">Home</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Articles</p>
                    <p className="text-2xl font-bold text-primary">{articles.length}+</p>
                  </div>
                  <BookOpen className="w-8 h-8 text-primary/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Videos</p>
                    <p className="text-2xl font-bold text-secondary">{videos.length}+</p>
                  </div>
                  <Video className="w-8 h-8 text-secondary/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Tools</p>
                    <p className="text-2xl font-bold text-blue-600">{tools.length}</p>
                  </div>
                  <Calculator className="w-8 h-8 text-blue-600/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Quick Tips</p>
                    <p className="text-2xl font-bold text-green-600">{tips.length}+</p>
                  </div>
                  <Lightbulb className="w-8 h-8 text-green-600/60" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Resource Tabs */}
        <Tabs defaultValue="articles" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="articles">Articles</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="tools">Tools</TabsTrigger>
            <TabsTrigger value="tips">Quick Tips</TabsTrigger>
          </TabsList>

          {/* Articles */}
          <TabsContent value="articles" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      {article.featured && (
                        <Badge className="absolute top-3 left-3 bg-yellow-500">
                          ⭐ Featured
                        </Badge>
                      )}
                      <Badge 
                        variant="outline" 
                        className="absolute top-3 right-3 bg-white/90"
                      >
                        {article.category}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2 line-clamp-2">{article.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center space-x-4 mb-4 text-xs text-muted-foreground">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {article.readTime} min read
                        </div>
                        <div className="flex items-center">
                          <Star className="w-3 h-3 mr-1" />
                          {article.likes}
                        </div>
                        <div className="flex items-center">
                          <Bookmark className="w-3 h-3 mr-1" />
                          {article.bookmarks}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Avatar className="w-6 h-6">
                            <AvatarImage src={article.authorAvatar} alt={article.author} />
                            <AvatarFallback className="text-xs">
                              {article.author.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="text-xs">
                            <p className="font-medium">{article.author}</p>
                            <p className="text-muted-foreground">{article.publishDate}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Videos */}
          <TabsContent value="videos" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videos.map((video, index) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                          <Video className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <Badge 
                        variant="outline" 
                        className="absolute bottom-3 right-3 bg-black/70 text-white"
                      >
                        {video.duration}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2">{video.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {video.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{video.author}</span>
                        <div className="flex items-center space-x-3">
                          <span>{video.views} views</span>
                          <Badge variant="outline">{video.category}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Tools */}
          <TabsContent value="tools" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${tool.color} flex items-center justify-center`}>
                          <tool.icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold">{tool.title}</h3>
                            {tool.popular && (
                              <Badge className="bg-yellow-100 text-yellow-700">Popular</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {tool.description}
                          </p>
                          <Badge variant="outline">{tool.category}</Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <h4 className="text-sm font-medium">Features:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {tool.features.map((feature, i) => (
                            <li key={i} className="flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Button className="w-full">
                        Launch Tool
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Tips */}
          <TabsContent value="tips" className="space-y-6">
            <div className="grid gap-4">
              {tips.map((tip, index) => (
                <motion.div
                  key={tip.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                          <tip.icon className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <Badge variant="outline">{tip.category}</Badge>
                            <Badge className={getDifficultyColor(tip.difficulty)}>
                              {tip.difficulty}
                            </Badge>
                            <Badge variant="secondary">{tip.cost}</Badge>
                          </div>
                          <h3 className="font-semibold mb-2">{tip.tip}</h3>
                          <p className="text-sm text-green-600 font-medium">{tip.impact}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Bookmark className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Featured Resource */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="p-8">
              <div className="flex items-start space-x-6">
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <Badge className="mb-3 bg-primary/20 text-primary">Featured Resource</Badge>
                  <h3 className="text-2xl font-bold mb-3">Carbon Reduction Masterclass</h3>
                  <p className="text-muted-foreground mb-4">
                    Comprehensive guide to reducing your carbon footprint by 50% or more. 
                    Includes practical strategies, real-world examples, and step-by-step action plans.
                  </p>
                  <div className="flex items-center space-x-4">
                    <Button size="lg">
                      <Download className="w-4 h-4 mr-2" />
                      Download Free Guide
                    </Button>
                    <Button variant="outline" size="lg">
                      <Share className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </div>
  );
}