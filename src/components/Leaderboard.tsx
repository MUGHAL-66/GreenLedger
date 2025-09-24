import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Medal, 
  Award, 
  TrendingUp, 
  TrendingDown,
  Users,
  Calendar,
  Filter,
  ChevronUp,
  ChevronDown,
  Crown
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const individualLeaders = [
  {
    id: 1,
    name: 'Alex Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face',
    carbonFootprint: 1.2,
    reduction: -24.5,
    trend: 'up',
    location: 'San Francisco',
    badges: ['🚴', '🌱', '⚡'],
    streak: 28
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b6af?w=64&h=64&fit=crop&crop=face',
    carbonFootprint: 1.8,
    reduction: -18.2,
    trend: 'up',
    location: 'Seattle',
    badges: ['♻️', '🌱', '🚊'],
    streak: 21,
    isCurrentUser: true
  },
  {
    id: 3,
    name: 'Marcus Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
    carbonFootprint: 1.9,
    reduction: -15.8,
    trend: 'up',
    location: 'Austin',
    badges: ['🏡', '🌞'],
    streak: 14
  },
  {
    id: 4,
    name: 'Emily Watson',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
    carbonFootprint: 2.1,
    reduction: -12.3,
    trend: 'down',
    location: 'Portland',
    badges: ['🚴', '♻️'],
    streak: 9
  },
  {
    id: 5,
    name: 'James Kim',
    avatar: 'https://images.unsplash.com/photo-1507101105822-7472b28e22ac?w=64&h=64&fit=crop&crop=face',
    carbonFootprint: 2.3,
    reduction: -8.7,
    trend: 'up',
    location: 'Denver',
    badges: ['🌱'],
    streak: 7
  }
];

const teamLeaders = [
  {
    id: 1,
    name: 'EcoTech Solutions',
    members: 24,
    avgFootprint: 1.6,
    totalReduction: 186.4,
    captain: 'Alex Chen',
    location: 'San Francisco',
    category: 'Corporate'
  },
  {
    id: 2,
    name: 'Green Family Network',
    members: 8,
    avgFootprint: 1.8,
    totalReduction: 124.2,
    captain: 'Sarah Johnson',
    location: 'Seattle',
    category: 'Family',
    isCurrentTeam: true
  },
  {
    id: 3,
    name: 'Sustainable Students',
    members: 15,
    avgFootprint: 2.1,
    totalReduction: 98.7,
    captain: 'Marcus Rodriguez',
    location: 'Austin',
    category: 'Education'
  },
  {
    id: 4,
    name: 'Carbon Crushers',
    members: 12,
    avgFootprint: 2.2,
    totalReduction: 87.3,
    captain: 'Emily Watson',
    location: 'Portland',
    category: 'Community'
  },
  {
    id: 5,
    name: 'Climate Champions',
    members: 18,
    avgFootprint: 2.4,
    totalReduction: 76.9,
    captain: 'James Kim',
    location: 'Denver',
    category: 'Corporate'
  }
];

const globalStats = {
  totalUsers: 52847,
  totalCarbonSaved: 1250000,
  avgReduction: 16.7,
  topCountry: 'Netherlands'
};

export function Leaderboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2: return <Medal className="w-6 h-6 text-gray-400" />;
      case 3: return <Award className="w-6 h-6 text-orange-500" />;
      default: return <span className="text-lg font-bold text-muted-foreground">#{position}</span>;
    }
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <ChevronUp className="w-4 h-4 text-green-500" />
    ) : (
      <ChevronDown className="w-4 h-4 text-red-500" />
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 p-4 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Leaderboard 🏆</h1>
            <p className="text-muted-foreground">See how you stack up against other eco-warriors</p>
          </div>
          <div className="flex items-center space-x-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Global Stats */}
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
                    <p className="text-sm font-medium text-muted-foreground">Global Members</p>
                    <p className="text-2xl font-bold text-primary">{globalStats.totalUsers.toLocaleString()}</p>
                  </div>
                  <Users className="w-8 h-8 text-primary/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">CO₂ Saved</p>
                    <p className="text-2xl font-bold text-secondary">{(globalStats.totalCarbonSaved / 1000).toFixed(0)}k kg</p>
                  </div>
                  <TrendingDown className="w-8 h-8 text-secondary/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Avg Reduction</p>
                    <p className="text-2xl font-bold text-green-600">{globalStats.avgReduction}%</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-600/60" />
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
                    <p className="text-sm font-medium text-muted-foreground">Leading Country</p>
                    <p className="text-2xl font-bold">{globalStats.topCountry}</p>
                  </div>
                  <Trophy className="w-8 h-8 text-yellow-500/60" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Leaderboard Tabs */}
        <Tabs defaultValue="individuals" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="individuals">Individual Leaders</TabsTrigger>
            <TabsTrigger value="teams">Team Rankings</TabsTrigger>
          </TabsList>

          {/* Individual Leaderboard */}
          <TabsContent value="individuals" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Individual Performers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {individualLeaders.map((user, index) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center space-x-4 p-4 rounded-lg border ${
                        user.isCurrentUser 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:bg-muted/50'
                      } transition-colors`}
                    >
                      {/* Rank */}
                      <div className="flex items-center justify-center w-12">
                        {getRankIcon(index + 1)}
                      </div>

                      {/* Avatar */}
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>

                      {/* User Info */}
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold">{user.name}</h3>
                          {user.isCurrentUser && <Badge variant="secondary">You</Badge>}
                          <div className="flex space-x-1">
                            {user.badges.map((badge, i) => (
                              <span key={i} className="text-sm">{badge}</span>
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{user.location}</p>
                      </div>

                      {/* Stats */}
                      <div className="text-right">
                        <div className="flex items-center space-x-2">
                          <div>
                            <p className="font-bold text-lg">{user.carbonFootprint}t CO₂</p>
                            <p className="text-sm text-muted-foreground">monthly avg</p>
                          </div>
                          <div className="flex items-center">
                            {getTrendIcon(user.trend)}
                          </div>
                        </div>
                      </div>

                      {/* Reduction */}
                      <div className="text-right">
                        <p className={`font-medium ${user.reduction < 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {user.reduction}%
                        </p>
                        <p className="text-xs text-muted-foreground">{user.streak} day streak</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <Button variant="outline">
                    View Full Rankings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team Leaderboard */}
          <TabsContent value="teams" className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Team Rankings</h3>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="corporate">Corporate</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="community">Community</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {teamLeaders.map((team, index) => (
                    <motion.div
                      key={team.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center space-x-4 p-4 rounded-lg border ${
                        team.isCurrentTeam 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:bg-muted/50'
                      } transition-colors`}
                    >
                      {/* Rank */}
                      <div className="flex items-center justify-center w-12">
                        {getRankIcon(index + 1)}
                      </div>

                      {/* Team Info */}
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-semibold">{team.name}</h3>
                          {team.isCurrentTeam && <Badge variant="secondary">Your Team</Badge>}
                          <Badge variant="outline" className="text-xs">
                            {team.category}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>👥 {team.members} members</span>
                          <span>👑 {team.captain}</span>
                          <span>📍 {team.location}</span>
                        </div>
                      </div>

                      {/* Team Stats */}
                      <div className="text-right">
                        <p className="font-bold text-lg">{team.avgFootprint}t CO₂</p>
                        <p className="text-sm text-muted-foreground">team avg</p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-lg text-green-600">{team.totalReduction}t</p>
                        <p className="text-sm text-muted-foreground">total saved</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 text-center">
                  <Button variant="outline">
                    View All Teams
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Your Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-6 h-6 text-primary" />
                <span>Your Ranking Progress</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">#2</div>
                  <p className="text-sm text-muted-foreground">Individual Rank</p>
                  <Badge className="mt-2 bg-green-100 text-green-700">↑2 positions</Badge>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">#2</div>
                  <p className="text-sm text-muted-foreground">Team Rank</p>
                  <Badge className="mt-2 bg-blue-100 text-blue-700">Same position</Badge>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">-18.2%</div>
                  <p className="text-sm text-muted-foreground">Carbon Reduction</p>
                  <Badge className="mt-2 bg-green-100 text-green-700">Excellent!</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

      </div>
    </div>
  );
}