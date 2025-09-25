import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Mail, Send, CheckCircle, Gift, Zap, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubscribed(true);
    setIsLoading(false);
    setEmail('');
  };

  const benefits = [
    {
      icon: Zap,
      title: 'Latest Tech Insights',
      description: 'Stay ahead with cutting-edge technology trends and industry insights.'
    },
    {
      icon: Gift,
      title: 'Exclusive Resources',
      description: 'Get access to premium guides, templates, and development tools.'
    },
    {
      icon: Users,
      title: 'Expert Tips',
      description: 'Learn from our team of seasoned developers and digital strategists.'
    }
  ];

  if (isSubscribed) {
    return (
      <section className="py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-purple-800 to-orange-800"></div>
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <Card className="max-w-2xl mx-auto border-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <div className="space-y-6">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Welcome to Our Community! 🎉
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Thank you for subscribing! Check your inbox for a welcome email with exclusive resources and insights.
                </p>
                <Button 
                  onClick={() => setIsSubscribed(false)}
                  variant="outline"
                  className="border-2"
                >
                  Subscribe Another Email
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-20 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-900 via-purple-800 to-orange-800"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-orange-300 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-purple-300 rounded-full blur-2xl"></div>
      </div>

      <div className="relative container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Side */}
          <div className="space-y-8 text-white">
            <div className="space-y-6">
              <Badge className="bg-white/20 text-white border-white/30 hover:bg-white/30">
                <Mail className="mr-2 h-4 w-4" />
                Join 5,000+ Subscribers
              </Badge>
              
              <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                <span className="block">Stay Ahead of the</span>
                <span className="block bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">
                  Digital Curve
                </span>
              </h2>
              
              <p className="text-lg text-purple-100 leading-relaxed">
                Get exclusive insights, industry trends, and actionable tips delivered straight to your inbox. 
                Join our community of forward-thinking professionals and never miss an update.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-orange-300" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-semibold text-white">{benefit.title}</h4>
                      <p className="text-sm text-purple-100">{benefit.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Proof */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-300">5K+</div>
                <div className="text-xs text-purple-200">Subscribers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-300">98%</div>
                <div className="text-xs text-purple-200">Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-300">2x</div>
                <div className="text-xs text-purple-200">Weekly</div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="relative">
            <Card className="border-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm shadow-2xl">
              <CardContent className="p-8 lg:p-10">
                <div className="space-y-6">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-orange-500 rounded-2xl flex items-center justify-center mx-auto">
                      <Mail className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Subscribe Now
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Get started with our newsletter and unlock exclusive content.
                    </p>
                  </div>

                  <form onSubmit={handleSubscribe} className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="newsletter-email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Email Address
                      </label>
                      <Input
                        id="newsletter-email"
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-12 border-2 focus:border-purple-500"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isLoading || !email}
                      className="w-full h-12 text-white font-semibold disabled:opacity-50"
                      style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                    >
                      {isLoading ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Subscribing...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Send className="h-4 w-4" />
                          <span>Subscribe Free</span>
                        </div>
                      )}
                    </Button>
                  </form>

                  <div className="text-center">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      No spam, unsubscribe at any time. We respect your privacy.
                    </p>
                  </div>

                  {/* Trust badges */}
                  <div className="flex justify-center items-center space-x-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>GDPR Compliant</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      <span>Secure & Private</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-orange-400 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-400 rounded-full opacity-60 animate-pulse delay-1000"></div>
          </div>
        </div>
      </div>
    </section>
  );
}