import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, CheckCircle, XCircle, Leaf, Chrome } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';


type AuthView = 'login' | 'signup' | 'forgot-password' | 'success';

interface AuthenticationProps {
  onAuthSuccess?: () => void;
  onBackToLanding?: () => void;
}

export function Authentication({ onAuthSuccess, onBackToLanding }: AuthenticationProps) {
  const [currentView, setCurrentView] = useState<AuthView>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    inviteCode: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /\d/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };
    
    Object.values(checks).forEach(check => {
      if (check) strength += 20;
    });
    
    return { strength, checks };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const renderLogin = () => (
    <div className="grid lg:grid-cols-2 min-h-screen">
      {/* Left Side - Image */}
      <div className="hidden lg:block relative bg-gradient-to-br from-primary/10 to-secondary/10">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1629787177096-9fbe3e2ef6f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHN1c3RhaW5hYmxlJTIwb2ZmaWNlfGVufDF8fHx8MTc1ODQ0NzEwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Team collaboration"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
        <div className="absolute bottom-8 left-8 text-white">
          <h3 className="text-2xl font-bold mb-2">Join 50,000+ eco-warriors</h3>
          <p className="text-lg opacity-90">Track, compete, and celebrate sustainable living together</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-primary">GreenLedger</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
            <p className="text-muted-foreground">Sign in to continue your green journey</p>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Social Login */}
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="w-full">
                    <Chrome className="w-4 h-4 mr-2" />
                    Google
                  </Button>
                  <Button variant="outline" className="w-full">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    Apple
                  </Button>
                </div>

                <div className="relative">
                  <Separator />
                  <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-sm text-muted-foreground">
                    or continue with email
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type="email"
                      placeholder="Email address"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-muted-foreground" />
                    <span>Remember me</span>
                  </label>
                  <Button
                    variant="link"
                    size="sm"
                    onClick={() => setCurrentView('forgot-password')}
                    className="p-0"
                  >
                    Forgot password?
                  </Button>
                </div>

                <Button className="w-full" onClick={onAuthSuccess}>
                  Sign In
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-6 space-y-2">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Button
                variant="link"
                size="sm"
                onClick={() => setCurrentView('signup')}
                className="p-0"
              >
                Sign up for free
              </Button>
            </p>
            {onBackToLanding && (
              <Button
                variant="link"
                size="sm"
                onClick={onBackToLanding}
                className="text-muted-foreground hover:text-foreground"
              >
                ← Back to Home
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );

  const renderSignup = () => (
    <div className="grid lg:grid-cols-2 min-h-screen">
      {/* Left Side - Form */}
      <div className="flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-primary">GreenLedger</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">Create your account</h2>
            <p className="text-muted-foreground">Join the community and start tracking today</p>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Social Login */}
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="w-full">
                    <Chrome className="w-4 h-4 mr-2" />
                    Google
                  </Button>
                  <Button variant="outline" className="w-full">
                    <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    Apple
                  </Button>
                </div>

                <div className="relative">
                  <Separator />
                  <span className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-sm text-muted-foreground">
                    or sign up with email
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type="email"
                      placeholder="Email address"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>

                  {/* Password Strength */}
                  {formData.password && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>Password strength</span>
                        <span className={`font-medium ${
                          passwordStrength.strength < 40 ? 'text-destructive' :
                          passwordStrength.strength < 80 ? 'text-yellow-600' :
                          'text-primary'
                        }`}>
                          {passwordStrength.strength < 40 ? 'Weak' :
                           passwordStrength.strength < 80 ? 'Good' :
                           'Strong'}
                        </span>
                      </div>
                      <Progress value={passwordStrength.strength} className="h-2" />
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {Object.entries({
                          'At least 8 characters': passwordStrength.checks.length,
                          'Uppercase letter': passwordStrength.checks.uppercase,
                          'Lowercase letter': passwordStrength.checks.lowercase,
                          'Number': passwordStrength.checks.number
                        }).map(([label, met]) => (
                          <div key={label} className={`flex items-center space-x-1 ${met ? 'text-primary' : 'text-muted-foreground'}`}>
                            {met ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                            <span>{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <Input
                    type="text"
                    placeholder="Team invite code (optional)"
                    value={formData.inviteCode}
                    onChange={(e) => handleInputChange('inviteCode', e.target.value)}
                  />
                </div>

                <div className="text-xs text-muted-foreground">
                  By signing up, you agree to our Terms of Service and Privacy Policy
                </div>

                <Button className="w-full" onClick={() => setCurrentView('success')}>
                  Create Account
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-6 space-y-2">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <Button
                variant="link"
                size="sm"
                onClick={() => setCurrentView('login')}
                className="p-0"
              >
                Sign in
              </Button>
            </p>
            {onBackToLanding && (
              <Button
                variant="link"
                size="sm"
                onClick={onBackToLanding}
                className="text-muted-foreground hover:text-foreground"
              >
                ← Back to Home
              </Button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block relative bg-gradient-to-br from-primary/10 to-secondary/10">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1683665281529-90ea475286e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGVudmlyb25tZW50JTIwbmF0dXJlJTIwZm9yZXN0fGVufDF8fHx8MTc1ODQ0ODYyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Green environment"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent" />
        <div className="absolute bottom-8 right-8 text-white text-right">
          <h3 className="text-2xl font-bold mb-2">Make every action count</h3>
          <p className="text-lg opacity-90">Start tracking your carbon footprint today</p>
        </div>
      </div>
    </div>
  );

  const renderForgotPassword = () => (
    <div className="min-h-screen flex items-center justify-center p-8 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <Card>
          <CardHeader className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-primary">GreenLedger</span>
            </div>
            <CardTitle>Reset your password</CardTitle>
            <p className="text-muted-foreground">Enter your email address and we'll send you a reset link</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  type="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Button className="w-full" onClick={() => setCurrentView('success')}>
                Send Reset Link
              </Button>
              
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setCurrentView('login')}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to sign in
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );

  const renderSuccess = () => (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-primary/5 to-secondary/5">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md text-center"
      >
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        
        <h2 className="text-3xl font-bold mb-4">Welcome to GreenLedger!</h2>
        <p className="text-muted-foreground mb-8">
          {currentView === 'success' && formData.name ? 
            `Hi ${formData.name}! Your account has been created successfully. Let's set up your profile to get started.` :
            "We've sent a password reset link to your email. Please check your inbox and follow the instructions."
          }
        </p>
        
        <Button 
          className="w-full mb-4" 
          onClick={onAuthSuccess}
        >
          {currentView === 'success' && formData.name ? 'Complete Setup' : 'Continue to Dashboard'}
        </Button>
        
        {formData.name && (
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            🎉 Account created successfully
          </Badge>
        )}
      </motion.div>
    </div>
  );

  const views = {
    login: renderLogin,
    signup: renderSignup,
    'forgot-password': renderForgotPassword,
    success: renderSuccess
  };

  return views[currentView]();
}