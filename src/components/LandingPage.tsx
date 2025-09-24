import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Leaf, 
  Users, 
  TrendingUp, 
  Award, 
  Target, 
  Zap, 
  Globe,
  ArrowRight,
  CheckCircle,
  Star,
  Play
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({ value, suffix = '', prefix = '' }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const increment = value / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-accent min-h-screen flex items-center">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1666618501639-2e51b86bdccd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGNvbW11bml0eSUyMHNvbGFyJTIwcGFuZWxzJTIwd2luZCUyMHR1cmJpbmVzfGVufDF8fHx8MTc1ODQ0NzA5NXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Sustainable community"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                🌱 Join 50,000+ eco-warriors
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Track Your
                <span className="block text-primary">Carbon Impact</span>
                Together
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Join a community of climate champions making real change. Track, compete, 
                and celebrate sustainable living with your neighbors, friends, and colleagues.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                  Start Tracking Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8">
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-primary mr-2" />
                  Free forever
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-primary mr-2" />
                  No setup required
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-primary mr-2" />
                  Privacy first
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1626796566116-a68c50c9fe06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGVudmlyb25tZW50JTIwbmF0dXJlJTIwZm9yZXN0JTIwY2FyYm9ufGVufDF8fHx8MTc1ODQ0NzA5OHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Green environment"
                  className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl"
                />
              </div>
              
              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-2xl p-6 border"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">
                    <AnimatedCounter value={42000} suffix=" kg" />
                  </div>
                  <p className="text-sm text-muted-foreground">CO₂ saved this month</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-4 border"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <div className="font-bold text-secondary">+24%</div>
                    <p className="text-xs text-muted-foreground">This week</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Community Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Users, label: 'Active Members', value: 52847, prefix: '' },
              { icon: Globe, label: 'CO₂ Saved (kg)', value: 1250000, prefix: '' },
              { icon: Award, label: 'Challenges Completed', value: 8934, prefix: '' },
              { icon: Target, label: 'Teams Formed', value: 1247, prefix: '' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center p-6 border-primary/10 hover:border-primary/30 transition-colors">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      <AnimatedCounter value={stat.value} prefix={stat.prefix} />
                    </div>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">✨ Features</Badge>
            <h2 className="text-4xl font-bold mb-4">Everything you need to go green</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple tools, powerful insights, and a supportive community to help you 
              make a meaningful impact on the environment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Personal Dashboard',
                description: 'Track your carbon footprint with beautiful charts and actionable insights.'
              },
              {
                icon: Users,
                title: 'Team Challenges',
                description: 'Join or create teams to compete in eco-friendly challenges with friends.'
              },
              {
                icon: Award,
                title: 'Achievements System',
                description: 'Earn badges and climb leaderboards as you build sustainable habits.'
              },
              {
                icon: Zap,
                title: 'Smart Calculations',
                description: 'AI-powered carbon calculations based on your lifestyle and activities.'
              },
              {
                icon: Globe,
                title: 'Community Impact',
                description: 'See how your actions contribute to your neighborhood and global goals.'
              },
              {
                icon: Target,
                title: 'Goal Setting',
                description: 'Set personalized targets and get recommendations to achieve them.'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">🚀 How It Works</Badge>
            <h2 className="text-4xl font-bold mb-4">Start your green journey in minutes</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {[
              {
                step: 1,
                title: 'Sign Up & Set Goals',
                description: 'Create your account and tell us about your lifestyle to get personalized carbon targets.'
              },
              {
                step: 2,
                title: 'Track Activities',
                description: 'Log your daily activities like transport, energy use, and diet with our simple weekly form.'
              },
              {
                step: 3,
                title: 'Compete & Improve',
                description: 'Join challenges, compete with friends, and watch your carbon footprint shrink over time.'
              }
            ].map((step, index) => (
              <div key={step.step} className="text-center relative">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-2xl font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 left-full w-12 h-0.5 bg-primary/30 transform -translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4">💬 Testimonials</Badge>
            <h2 className="text-4xl font-bold mb-4">Loved by eco-warriors worldwide</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'Environmental Scientist',
                content: 'GreenLedger transformed how our research team approaches sustainability. The team challenges keep us motivated!',
                rating: 5
              },
              {
                name: 'Marcus Rodriguez',
                role: 'Community Organizer',
                content: 'Finally, a platform that makes carbon tracking fun and social. Our neighborhood reduced emissions by 30%!',
                rating: 5
              },
              {
                name: 'Emily Watson',
                role: 'Tech Startup Founder',
                content: 'The insights helped our company identify easy wins. We\'re now carbon neutral thanks to the actionable recommendations.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={testimonial.name} className="p-6">
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-90"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to make an impact?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Join thousands of people already tracking their carbon footprint and making a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 bg-white text-primary hover:bg-white/90">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-primary">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}