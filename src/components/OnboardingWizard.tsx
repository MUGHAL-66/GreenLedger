import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Users, 
  MapPin, 
  Home, 
  Camera, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Upload,
  Leaf
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface OnboardingWizardProps {
  onComplete?: () => void;
}

export function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    accountType: '',
    location: '',
    householdSize: '',
    avatar: null as File | null,
    avatarPreview: ''
  });

  const steps = [
    { id: 'type', title: 'Account Type', description: 'How will you be using GreenLedger?' },
    { id: 'location', title: 'Location', description: 'Help us provide local insights' },
    { id: 'household', title: 'Household', description: 'Tell us about your living situation' },
    { id: 'avatar', title: 'Profile Photo', description: 'Add a photo to personalize your account' }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete?.();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          avatar: file,
          avatarPreview: e.target?.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  const renderAccountTypeStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">Choose your account type</h3>
        <p className="text-muted-foreground">This helps us customize your experience</p>
      </div>

      <div className="grid gap-4">
        <Card 
          className={`cursor-pointer transition-all hover:shadow-md ${
            formData.accountType === 'individual' ? 'ring-2 ring-primary bg-primary/5' : ''
          }`}
          onClick={() => setFormData(prev => ({ ...prev, accountType: 'individual' }))}
        >
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold mb-2">Individual Tracker</h4>
                <p className="text-muted-foreground text-sm">
                  Track your personal carbon footprint and compete in individual challenges.
                </p>
              </div>
              {formData.accountType === 'individual' && (
                <CheckCircle className="w-6 h-6 text-primary" />
              )}
            </div>
          </CardContent>
        </Card>

        <Card 
          className={`cursor-pointer transition-all hover:shadow-md ${
            formData.accountType === 'team' ? 'ring-2 ring-primary bg-primary/5' : ''
          }`}
          onClick={() => setFormData(prev => ({ ...prev, accountType: 'team' }))}
        >
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-secondary" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold mb-2">Team/Household Admin</h4>
                <p className="text-muted-foreground text-sm">
                  Create and manage a team for your family, friends, or colleagues.
                </p>
                <Badge className="mt-2 bg-secondary/10 text-secondary">
                  Can invite members
                </Badge>
              </div>
              {formData.accountType === 'team' && (
                <CheckCircle className="w-6 h-6 text-primary" />
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );

  const renderLocationStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">What's your location?</h3>
        <p className="text-muted-foreground">
          We'll use this to provide local carbon data, weather insights, and community challenges
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, location: value }))}>
            <SelectTrigger className="pl-12">
              <SelectValue placeholder="Select your city/region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="san-francisco">San Francisco, CA</SelectItem>
              <SelectItem value="new-york">New York, NY</SelectItem>
              <SelectItem value="london">London, UK</SelectItem>
              <SelectItem value="toronto">Toronto, ON</SelectItem>
              <SelectItem value="sydney">Sydney, AU</SelectItem>
              <SelectItem value="berlin">Berlin, DE</SelectItem>
              <SelectItem value="tokyo">Tokyo, JP</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {formData.location === 'other' && (
          <Input 
            placeholder="Enter your city and country"
            className="mt-2"
          />
        )}

        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
          <h4 className="font-semibold text-sm">What we'll use your location for:</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>Local energy grid carbon intensity</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>Regional transportation options</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>Community challenges in your area</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>Local sustainability resources</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderHouseholdStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">Tell us about your household</h3>
        <p className="text-muted-foreground">
          This helps us calculate more accurate carbon footprints for shared resources
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Select onValueChange={(value) => setFormData(prev => ({ ...prev, householdSize: value }))}>
            <SelectTrigger className="pl-12">
              <SelectValue placeholder="Household size" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">Just me (1 person)</SelectItem>
              <SelectItem value="2">2 people</SelectItem>
              <SelectItem value="3">3 people</SelectItem>
              <SelectItem value="4">4 people</SelectItem>
              <SelectItem value="5">5 people</SelectItem>
              <SelectItem value="6+">6+ people</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="bg-accent/50 rounded-lg p-4">
          <h4 className="font-semibold text-sm mb-3">Why we ask about household size:</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              • <strong>Shared utilities:</strong> We'll divide electricity, gas, and water usage by household members
            </p>
            <p>
              • <strong>Accurate calculations:</strong> Get personalized carbon footprint estimates
            </p>
            <p>
              • <strong>Fair comparisons:</strong> Compare with similar household sizes in challenges
            </p>
          </div>
        </div>

        {formData.accountType === 'team' && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <Users className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <h5 className="font-semibold text-sm">Team Admin Benefits</h5>
                  <p className="text-xs text-muted-foreground mt-1">
                    As a team admin, you can invite household members to track their individual 
                    contributions while seeing combined household impact.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );

  const renderAvatarStep = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold mb-2">Add a profile photo</h3>
        <p className="text-muted-foreground">
          Optional: Add a photo to personalize your profile and make it easier for team members to recognize you
        </p>
      </div>

      <div className="text-center space-y-6">
        <div className="inline-block relative">
          <Avatar className="w-32 h-32">
            {formData.avatarPreview ? (
              <AvatarImage src={formData.avatarPreview} alt="Profile" />
            ) : (
              <AvatarFallback className="bg-primary/10">
                <Camera className="w-8 h-8 text-primary" />
              </AvatarFallback>
            )}
          </Avatar>
          
          <label className="absolute bottom-0 right-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors">
            <Upload className="w-5 h-5 text-white" />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        <div className="max-w-sm mx-auto">
          <label className="block w-full">
            <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg p-8 hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground text-center">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-muted-foreground text-center mt-1">
                PNG, JPG up to 5MB
              </p>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        <div className="text-xs text-muted-foreground max-w-md mx-auto">
          <p className="mb-2">✨ <strong>Pro tip:</strong> A friendly photo helps build community connections!</p>
          <p>You can always change or remove your photo later in profile settings.</p>
        </div>
      </div>
    </motion.div>
  );

  const stepComponents = [
    renderAccountTypeStep,
    renderLocationStep,
    renderHouseholdStep,
    renderAvatarStep
  ];

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.accountType !== '';
      case 1: return formData.location !== '';
      case 2: return formData.householdSize !== '';
      case 3: return true; // Avatar is optional
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-primary">GreenLedger</span>
          </div>
          <Badge className="mb-4 bg-primary/10 text-primary">
            Welcome! Let's set up your account
          </Badge>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Indicator */}
        <div className="flex justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center text-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                index <= currentStep 
                  ? 'bg-primary text-white' 
                  : 'bg-muted text-muted-foreground'
              }`}>
                {index < currentStep ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  index + 1
                )}
              </div>
              <div className="mt-2 text-xs font-medium hidden sm:block">
                {step.title}
              </div>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <AnimatePresence mode="wait">
              {stepComponents[currentStep]()}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex items-center"
          >
            {currentStep === steps.length - 1 ? 'Complete Setup' : 'Next Step'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Skip Option */}
        <div className="text-center mt-4">
          <Button 
            variant="link" 
            onClick={onComplete}
            className="text-muted-foreground hover:text-foreground"
          >
            Skip setup for now
          </Button>
        </div>
      </div>
    </div>
  );
}