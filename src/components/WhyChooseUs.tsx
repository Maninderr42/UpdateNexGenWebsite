import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Shield, 
  Zap, 
  Users, 
  Trophy, 
  Clock, 
  Target,
  CheckCircle,
  Star
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function WhyChooseUs() {
  const features = [
    {
      icon: Shield,
      title: 'Proven Security',
      description: 'Enterprise-grade security measures protecting your data and applications with 99.9% uptime guarantee.',
      color: 'from-purple-500 to-violet-600',
      stats: '256-bit SSL'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance ensuring your applications load 3x faster than industry standards.',
      color: 'from-orange-500 to-red-500',
      stats: '<2s Load Time'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Certified professionals with 50+ years combined experience in cutting-edge technologies.',
      color: 'from-blue-500 to-cyan-500',
      stats: '15+ Experts'
    },
    {
      icon: Trophy,
      title: 'Award Winning',
      description: 'Recognized excellence with multiple industry awards and certifications for quality delivery.',
      color: 'from-yellow-500 to-orange-500',
      stats: '12+ Awards'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock technical support ensuring your business never experiences downtime.',
      color: 'from-green-500 to-emerald-500',
      stats: 'Always Online'
    },
    {
      icon: Target,
      title: 'Results Driven',
      description: 'Focused on delivering measurable ROI with an average 40% improvement in business metrics.',
      color: 'from-purple-600 to-pink-500',
      stats: '40% ROI Boost'
    }
  ];

  const testimonialHighlights = [
    { stat: '98%', label: 'Client Satisfaction', icon: Star },
    { stat: '200+', label: 'Projects Delivered', icon: Trophy },
    { stat: '15+', label: 'Industries Served', icon: Target },
    { stat: '5+', label: 'Years Excellence', icon: CheckCircle }
  ];

  return (
    <section className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-orange-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-purple-400 to-orange-400 rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-orange-400 to-purple-400 rounded-full opacity-10 blur-3xl"></div>

      <div className="relative container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-6 mb-16">
          <Badge 
            className="px-6 py-2 text-sm font-medium"
            style={{ 
              background: 'linear-gradient(45deg, #7C3AED, #F97316)',
              color: 'white'
            }}
          >
            Why Choose DigitalPro
          </Badge>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            <span className="block">Experience Excellence</span>
            <span 
              className="block bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
            >
              That Delivers Results
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We don't just build software; we craft digital experiences that transform businesses. 
            Here's what sets us apart from the competition and makes us the preferred choice for forward-thinking companies.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {testimonialHighlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-orange-500 mb-3">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div 
                  className="text-2xl lg:text-3xl font-bold mb-1 bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                >
                  {item.stat}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="group border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Card hover effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <CardContent className="p-8 relative">
                  <div className="space-y-6">
                    {/* Icon with gradient background */}
                    <div className="flex items-center justify-between">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                      <Badge variant="secondary" className="text-xs font-semibold">
                        {feature.stats}
                      </Badge>
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-3">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                    </div>

                    {/* Bottom accent line */}
                    <div className={`h-1 w-full bg-gradient-to-r ${feature.color} rounded-full opacity-20 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{ 
              backgroundImage: 'radial-gradient(circle at 20% 50%, #7C3AED 0%, transparent 50%), radial-gradient(circle at 80% 50%, #F97316 0%, transparent 50%)'
            }}></div>
          </div>
          
          <div className="relative space-y-6">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
              Ready to Experience the Difference?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who've transformed their businesses with our expertise. 
              Let's discuss how we can help you achieve your digital goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                className="px-8 py-4 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
                style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
              >
                Start Your Project Today
              </button>
              <button className="px-8 py-4 text-purple-600 font-semibold border-2 border-purple-600 rounded-xl hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300">
                View Our Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}