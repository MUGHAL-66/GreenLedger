import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Target, 
  Calendar, 
  Users, 
  Award, 
  Clock, 
  CheckCircle,
  Star,
  Zap,
  Bike,
  Home,
  Utensils,
  Recycle,
  Plus,
  Trophy,
  Timer,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

const activeChallenges = [
  {
    id: 1,
    title: 'Bike Week Challenge',
    description: 'Use bike/walk for all trips under 3 miles for one week',
    category: 'Transport',
    difficulty: 'Medium',
    participants: 1247,
    timeLeft: '3 days',
    progress: 65,
    target: 7,
    current: 4,
    unit: 'days',
    reward: 150,
    icon: Bike,
    color: 'from-green-500 to-emerald-600',
    isJoined: true
  },
  {
    id: 2,
    title: 'Energy Efficiency Week',
    description: 'Reduce energy consumption by 20% compared to last month',
    category: 'Energy',
    difficulty: 'Hard',
    participants: 892,
    timeLeft: '5 days',
    progress: 30,
    target: 20,
    current: 6,
    unit: '% reduction',
    reward: 200,
    icon: Zap,
    color: 'from-yellow-500 to-orange-600',
    isJoined: true
  },
  {
    id: 3,
    title: 'Zero Waste Weekend',
    description: 'Generate zero landfill waste for an entire weekend',
    category: 'Waste',
    difficulty: 'Easy',
    participants: 2103,
    timeLeft: '2 days',
    progress: 85,
    target: 2,
    current: 1.7,
    unit: 'days',
    reward: 100,
    icon: Recycle,
    color: 'from-blue-500 to-cyan-600',
    isJoined: false
  }
];

const availableChallenges = [
  {
    id: 4,
    title: 'Plant-Based Month',
    description: 'Eat only plant-based meals for 30 days',
    category: 'Food',
    difficulty: 'Hard',
    participants: 567,
    duration: '30 days',
    reward: 500,
    icon: Utensils,
    color: 'from-green-400 to-green-600',
    startDate: 'Oct 1'
  },
  {
    id: 5,
    title: 'Smart Home Setup',
    description: 'Install and use 5 energy-saving smart home devices',
    category: 'Home',
    difficulty: 'Medium',
    participants: 234,
    duration: '14 days',
    reward: 300,
    icon: Home,
    color: 'from-purple-500 to-indigo-600',
    startDate: 'Sep 25'
  },
  {
    id: 6,
    title: 'Local Food Challenge',
    description: 'Source 80% of groceries from local producers',
    category: 'Food',
    difficulty: 'Easy',
    participants: 1456,
    duration: '7 days',
    reward: 150,
    icon: Utensils,
    color: 'from-emerald-500 to-teal-600',
    startDate: 'Sep 30'
  }
];

const completedChallenges = [
  {
    id: 7,
    title: 'Plastic-Free Week',
    description: 'Avoid single-use plastics for one week',
    category: 'Waste',
    completedDate: 'Sep 15',
    reward: 120,
    rank: 15,
    participants: 892,
    badge: '♻️'
  },
  {
    id: 8,
    title: 'Green Commute Challenge',
    description: 'Use public transport or bike for daily commute',
    category: 'Transport',
    completedDate: 'Sep 1',
    reward: 200,
    rank: 8,
    participants: 1234,
    badge: '🚴'
  }
];

const teamChallenges = [
  {
    id: 9,
    title: 'Office Energy Reduction',
    description: 'Team challenge: Reduce office energy by 30%',
    team: 'Green Family Network',
    participants: 8,
    progress: 78,
    target: 30,
    current: 23.4,
    timeLeft: '12 days',
    reward: 1000
  }
];

const leaderboards = [
  { rank: 1, name: 'Alex Chen', points: 2450, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
  { rank: 2, name: 'Sarah Johnson', points: 2380, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b6af?w=32&h=32&fit=crop&crop=face', isCurrentUser: true },
  { rank: 3, name: 'Marcus Rodriguez', points: 2210, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' }
];

export function Challenges() {
  const [selectedTab, setSelectedTab] = useState('active');
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Transport': return Bike;
      case 'Energy': return Zap;
      case 'Food': return Utensils;
      case 'Waste': return Recycle;
      case 'Home': return Home;
      default: return Target;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Challenges 🎯</h1>
            <p className="text-muted-foreground">Take on challenges to reduce your carbon footprint and earn rewards</p>
          </div>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            <Plus className="w-5 h-5 mr-2" />
            Create Challenge
          </Button>
        </div>

        {/* Stats Cards */}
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
                    <p className="text-sm font-medium text-muted-foreground">Active Challenges</p>
                    <p className="text-2xl font-bold text-primary">{activeChallenges.length}</p>
                  </div>
                  <Target className="w-8 h-8 text-primary/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold text-secondary">{completedChallenges.length}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-secondary/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Points Earned</p>
                    <p className="text-2xl font-bold text-yellow-600">2,380</p>
                  </div>
                  <Star className="w-8 h-8 text-yellow-600/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Global Rank</p>
                    <p className="text-2xl font-bold text-orange-600">#2</p>
                  </div>
                  <Trophy className="w-8 h-8 text-orange-600/60" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Challenge Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="active">Active ({activeChallenges.filter(c => c.isJoined).length})</TabsTrigger>
            <TabsTrigger value="available">Available</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          {/* Active Challenges */}
          <TabsContent value="active" className="space-y-6">
            <div className="grid gap-6">
              {activeChallenges.filter(challenge => challenge.isJoined).map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden">
                    <div className={`h-2 bg-gradient-to-r ${challenge.color}`} />
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${challenge.color} flex items-center justify-center`}>
                            <challenge.icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-1">{challenge.title}</h3>
                            <p className="text-muted-foreground mb-2">{challenge.description}</p>
                            <div className="flex items-center space-x-3">
                              <Badge variant="outline">{challenge.category}</Badge>
                              <Badge className={getDifficultyColor(challenge.difficulty)}>
                                {challenge.difficulty}
                              </Badge>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Users className="w-4 h-4 mr-1" />
                                {challenge.participants.toLocaleString()} joined
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center text-sm text-muted-foreground mb-2">
                            <Clock className="w-4 h-4 mr-1" />
                            {challenge.timeLeft} left
                          </div>
                          <Badge className="bg-yellow-100 text-yellow-700">
                            <Star className="w-3 h-3 mr-1" />
                            {challenge.reward} points
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress: {challenge.current} / {challenge.target} {challenge.unit}</span>
                          <span className="font-medium">{challenge.progress}%</span>
                        </div>
                        <Progress value={challenge.progress} className="h-3" />
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        <Button size="sm">
                          Update Progress
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Available Challenges */}
          <TabsContent value="available" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${challenge.color} flex items-center justify-center mb-4`}>
                        <challenge.icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 className="font-semibold mb-2">{challenge.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {challenge.description}
                      </p>
                      
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <Badge variant="outline">{challenge.category}</Badge>
                          <Badge className={getDifficultyColor(challenge.difficulty)}>
                            {challenge.difficulty}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            {challenge.participants} joined
                          </div>
                          <div className="flex items-center">
                            <Timer className="w-4 h-4 mr-1" />
                            {challenge.duration}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <Badge className="bg-yellow-100 text-yellow-700">
                            <Star className="w-3 h-3 mr-1" />
                            {challenge.reward} points
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            Starts {challenge.startDate}
                          </span>
                        </div>
                      </div>
                      
                      <Button className="w-full">
                        Join Challenge
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Team Challenges */}
          <TabsContent value="team" className="space-y-6">
            {teamChallenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{challenge.title}</h3>
                        <p className="text-muted-foreground mb-2">{challenge.description}</p>
                        <div className="flex items-center space-x-3">
                          <Badge variant="secondary">{challenge.team}</Badge>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Users className="w-4 h-4 mr-1" />
                            {challenge.participants} team members
                          </div>
                        </div>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-700">
                        <Star className="w-3 h-3 mr-1" />
                        {challenge.reward} points
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span>Team Progress: {challenge.current}% / {challenge.target}% reduction</span>
                        <span className="font-medium">{challenge.progress}%</span>
                      </div>
                      <Progress value={challenge.progress} className="h-3" />
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{challenge.timeLeft} remaining</span>
                        <span>Almost there! 🎉</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </TabsContent>

          {/* Completed Challenges */}
          <TabsContent value="completed" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {completedChallenges.map((challenge, index) => (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-green-200 bg-green-50/50">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-3">
                          <div className="text-2xl">{challenge.badge}</div>
                          <div>
                            <h3 className="font-semibold text-green-800">{challenge.title}</h3>
                            <p className="text-sm text-green-600 mb-2">{challenge.description}</p>
                            <div className="flex items-center space-x-3 text-sm text-green-600">
                              <Badge variant="outline" className="border-green-300 text-green-700">
                                {challenge.category}
                              </Badge>
                              <span>Completed {challenge.completedDate}</span>
                            </div>
                          </div>
                        </div>
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-green-600">
                          Ranked #{challenge.rank} out of {challenge.participants} participants
                        </div>
                        <Badge className="bg-green-100 text-green-700">
                          <Star className="w-3 h-3 mr-1" />
                          +{challenge.reward} points
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Challenge Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <span>Challenge Leaderboard</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboards.map((user, index) => (
                  <div 
                    key={user.rank}
                    className={`flex items-center space-x-4 p-3 rounded-lg ${
                      user.isCurrentUser ? 'bg-primary/5 border border-primary/20' : 'hover:bg-muted/50'
                    }`}
                  >
                    <div className="w-8 h-8 flex items-center justify-center">
                      {user.rank === 1 && <Trophy className="w-6 h-6 text-yellow-500" />}
                      {user.rank === 2 && <Award className="w-6 h-6 text-gray-400" />}
                      {user.rank === 3 && <Award className="w-6 h-6 text-orange-500" />}
                      {user.rank > 3 && <span className="font-bold text-muted-foreground">#{user.rank}</span>}
                    </div>
                    
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{user.name}</span>
                        {user.isCurrentUser && <Badge variant="secondary">You</Badge>}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-yellow-600">{user.points.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">points</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </div>
  );
}