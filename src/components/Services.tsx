import { Card, CardContent } from './ui/card';
import { 
  Code, 
  Smartphone, 
  Cloud, 
  Database, 
  Shield, 
  Zap, 
  Globe, 
  BarChart3,
  Lock,
  Cpu,
  Palette,
  Settings
} from 'lucide-react';
import { useEffect } from 'react';

interface ServicesProps {
  onServiceClick?: (serviceId: string) => void;
}

export function Services({ onServiceClick }: ServicesProps) {
  useEffect(() => {
    // Initialize AOS
    const initAOS = async () => {
      const AOS = (await import('aos')).default;
      await import('aos/dist/aos.css');
      AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
      });
    };
    initAOS();
  }, []);

  const services = [
    {
      id: 'custom-software',
      icon: Code,
      title: 'Custom Software Development',
      description: 'Tailored software solutions built specifically for your business needs, from enterprise applications to specialized tools.',
      color: 'from-blue-500 to-blue-600',
      features: ['Enterprise Applications', 'API Development', 'Legacy System Modernization']
    },
    {
      id: 'mobile-app',
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android.',
      color: 'from-green-500 to-green-600',
      features: ['iOS & Android Apps', 'Cross-Platform Solutions', 'App Store Optimization']
    },
    {
      id: 'web-development',
      icon: Globe,
      title: 'Web Development',
      description: 'Modern, responsive web applications and websites that engage users and drive business growth.',
      color: 'from-purple-500 to-purple-600',
      features: ['React/Next.js Apps', 'E-commerce Platforms', 'Progressive Web Apps']
    },
    {
      id: 'data-analytics',
      icon: BarChart3,
      title: 'Data Analytics & BI',
      description: 'Transform your data into actionable insights with advanced analytics and business intelligence solutions.',
      color: 'from-orange-500 to-orange-600',
      features: ['Data Visualization', 'Machine Learning', 'Business Intelligence']
    },
    {
      id: 'cybersecurity',
      icon: Lock,
      title: 'Cybersecurity Services',
      description: 'Comprehensive security solutions to protect your digital assets and ensure compliance with industry standards.',
      color: 'from-red-500 to-red-600',
      features: ['Security Audits', 'Penetration Testing', 'Compliance Management']
    },
    {
      id: 'cloud-solutions',
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services to optimize performance and reduce operational costs.',
      color: 'from-indigo-500 to-indigo-600',
      features: ['Cloud Migration', 'DevOps Solutions', 'Infrastructure Management']
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 lg:px-8">
        <div 
          className="text-center space-y-6 mb-16 lg:mb-20"
          data-aos="fade-up"
        >
          <h2 
            className="text-3xl lg:text-5xl font-bold leading-tight"
            style={{ fontFamily: 'var(--font-family-heading)' }}
          >
            Comprehensive {' '}
            <span 
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
            >
              Software Solutions
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            From concept to deployment, we deliver end-to-end software solutions that drive digital transformation and business growth. Our expert team combines cutting-edge technology with proven methodologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={service.id}
                className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white dark:bg-gray-800 hover:-translate-y-3 cursor-pointer overflow-hidden"
                onClick={() => onServiceClick?.(service.id)}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <CardContent className="p-8 lg:p-10">
                  <div className="space-y-6">
                    {/* Icon */}
                    <div 
                      className="w-16 h-16 rounded-2xl bg-gradient-to-r flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg"
                      style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    {/* Title */}
                    <h3 
                      className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors leading-tight"
                      style={{ fontFamily: 'var(--font-family-heading)' }}
                    >
                      {service.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                      {service.description}
                    </p>
                    
                    {/* Features */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 uppercase tracking-wide">
                        Key Features:
                      </h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300">
                            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-orange-500 mt-2 flex-shrink-0"></div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Learn More Link */}
                    <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                      <span className="text-sm font-medium text-purple-600 dark:text-purple-400 group-hover:text-orange-500 transition-colors">
                        Learn More →
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* Call to Action */}
        <div 
          className="text-center mt-16 lg:mt-20"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <div className="space-y-6">
            <h3 
              className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              Need Something Custom?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Don't see exactly what you're looking for? We specialize in creating tailored solutions for unique business requirements.
            </p>
            <button 
              className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
            >
              Discuss Your Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}