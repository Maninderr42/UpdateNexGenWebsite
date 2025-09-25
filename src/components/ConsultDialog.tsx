import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  Mail, 
  Phone, 
  User, 
  Building, 
  Send, 
  CheckCircle,
  Clock,
  Star,
  Users,
  ArrowRight,
  MessageCircle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ConsultDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ConsultDialog({ open, onOpenChange }: ConsultDialogProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '',
    budget: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitted(true);
    setIsLoading(false);
    
    // Reset form after showing success message
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        serviceType: '',
        budget: '',
        message: ''
      });
      onOpenChange(false);
    }, 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const benefits = [
    { icon: CheckCircle, text: 'Free 30-minute consultation' },
    { icon: Clock, text: 'Response within 24 hours' },
    { icon: Star, text: 'Expert technical guidance' },
    { icon: Users, text: 'Dedicated project team' }
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '24/7', label: 'Support Available' }
  ];

  if (isSubmitted) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-lg mx-auto p-0 bg-white dark:bg-gray-800 border-0 overflow-hidden">
          <div className="p-8 text-center">
            <div className="space-y-6">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Thank You! 🎉
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  We've received your consultation request. Our team will contact you within 24 hours to schedule your free consultation.
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-orange-50 dark:from-purple-900/20 dark:to-orange-900/20 rounded-lg p-4">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>What's next?</strong> Check your email for a confirmation and calendar link to book your preferred time slot.
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl mx-auto p-0 bg-white dark:bg-gray-800 border-0 overflow-hidden">
        <div className="grid md:grid-cols-2 min-h-[600px]">
          {/* Left Side - Consultation Image */}
          <div 
            className="relative p-8 text-white flex flex-col justify-between"
            style={{ background: 'linear-gradient(135deg, #7C3AED 0%, #F97316 100%)' }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ 
                backgroundImage: 'radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 50%, white 0%, transparent 50%)'
              }}></div>
            </div>

            <div className="relative z-10 space-y-8">
              {/* Header */}
              <div className="space-y-4">
                <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Free Consultation
                </Badge>
                
                <h2 className="text-3xl font-bold leading-tight">
                  Let's Discuss Your{' '}
                  <span className="block text-orange-200">
                    Next Big Project
                  </span>
                </h2>
                
                <p className="text-lg text-purple-100 leading-relaxed">
                  Get expert advice tailored to your business needs. Our consultation covers technical requirements, 
                  timeline planning, and cost estimation—completely free.
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-white">What You'll Get:</h3>
                <div className="space-y-3">
                  {benefits.map((benefit, index) => {
                    const Icon = benefit.icon;
                    return (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="h-4 w-4 text-orange-200" />
                        </div>
                        <span className="text-purple-100">{benefit.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stats */}
              <div className="flex justify-between items-center pt-6 border-t border-white/20">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-orange-200">{stat.number}</div>
                    <div className="text-xs text-purple-200">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real People Photo */}
            <div className="relative mt-8">
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbnxlbnwxfHx8fDE3NTgxNzk4NjN8MA&ixlib=rb-4.1.0&q=80&w=400"
                  alt="Professional business consultant ready to help"
                  className="w-full h-40 object-cover rounded-lg"
                />
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2">
                  <p className="text-xs text-gray-800 font-medium">Ready to help you succeed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-8">
            <div className="space-y-6">
              {/* Form Header */}
              <div className="space-y-3">
                <DialogTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                  Book Your Free Consultation
                </DialogTitle>
                <p className="text-gray-600 dark:text-gray-300">
                  Fill out the form below and we'll get back to you within 24 hours to schedule your consultation.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                    className="h-11"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                      <Mail className="mr-2 h-4 w-4" />
                      Email *
                    </label>
                    <Input
                      type="email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                      <Phone className="mr-2 h-4 w-4" />
                      Phone
                    </label>
                    <Input
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="h-11"
                    />
                  </div>
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
                    <Building className="mr-2 h-4 w-4" />
                    Company Name
                  </label>
                  <Input
                    type="text"
                    placeholder="Your Company"
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    className="h-11"
                  />
                </div>

                {/* Service Type & Budget */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Service Needed *
                    </label>
                    <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="web-development">Web Development</SelectItem>
                        <SelectItem value="mobile-app">Mobile App</SelectItem>
                        <SelectItem value="custom-software">Custom Software</SelectItem>
                        <SelectItem value="cloud-migration">Cloud Migration</SelectItem>
                        <SelectItem value="consulting">Technical Consulting</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Budget Range
                    </label>
                    <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                      <SelectTrigger className="h-11">
                        <SelectValue placeholder="Select budget" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-10k">Under $10k</SelectItem>
                        <SelectItem value="10k-25k">$10k - $25k</SelectItem>
                        <SelectItem value="25k-50k">$25k - $50k</SelectItem>
                        <SelectItem value="50k-100k">$50k - $100k</SelectItem>
                        <SelectItem value="over-100k">Over $100k</SelectItem>
                        <SelectItem value="not-sure">Not sure yet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Project Details *
                  </label>
                  <Textarea
                    placeholder="Tell us about your project, timeline, and any specific requirements..."
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    required
                    rows={4}
                    className="resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  disabled={isLoading || !formData.name || !formData.email || !formData.serviceType || !formData.message}
                  className="w-full h-12 text-white font-semibold disabled:opacity-50"
                  style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Booking Consultation...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <Send className="h-4 w-4" />
                      <span>Book Free Consultation</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  )}
                </Button>
              </form>

              {/* Privacy Notice */}
              <p className="text-xs text-gray-500 text-center">
                By submitting this form, you agree to our privacy policy. We'll only use your information to contact you about your consultation.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}