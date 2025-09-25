import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Users, 
  Target, 
  Award, 
  Lightbulb, 
  Heart, 
  Zap,
  ArrowRight,
  CheckCircle,
  Search,
  Code,
  Rocket,
  Settings
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We stay ahead of the curve, embracing new technologies and methodologies to deliver cutting-edge solutions.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Your success is our success. We build long-term partnerships based on trust, transparency and results.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Award,
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in every project, ensuring robust, scalable, and maintainable solutions.',
      color: 'from-blue-500 to-purple-500'
    },
    {
      icon: Zap,
      title: 'Agile Delivery',
      description: 'Fast, iterative development cycles that allow for flexibility and quick adaptation to changing requirements.',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const achievements = [
    { metric: '5+', label: 'Projects Completed', sublabel: 'Across diverse industries' },
    { metric: '5+', label: 'Happy Clients', sublabel: 'Long-term partnerships' },
    { metric: '3+', label: 'Years Experience', sublabel: 'In digital innovation' },
    { metric: '98%', label: 'Success Rate', sublabel: 'Project delivery on time' }
  ];



  const developmentProcess = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We understand your business needs, analyze requirements, and create a comprehensive project roadmap.',
      icon: Search
    },
    {
      step: '02',
      title: 'Design & Architecture',
      description: 'Our team designs user-centric interfaces and robust system architecture for optimal performance.',
      icon: Target
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'Agile development with continuous testing ensures high-quality, bug-free software delivery.',
      icon: Code
    },
    {
      step: '04',
      title: 'Deployment & Support',
      description: 'Seamless deployment with ongoing maintenance and support to keep your systems running smoothly.',
      icon: Rocket
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pb-24 overflow-hidden mt-8">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-orange-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center px-10">
            <div className="space-y-8" data-aos="fade-right">
              <div className="space-y-6">
                <Badge 
                  className="px-4 py-2 text-sm font-medium"
                  style={{ 
                    background: 'linear-gradient(45deg, #7C3AED, #F97316)',
                    color: 'white'
                  }}
                  data-aos="fade-up"
                >
                  About DigitalPro
                </Badge>
                <h1 
                  className="text-3xl lg:text-5xl font-bold leading-tight"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  Crafting Digital{' '}
                  <span 
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                  >
                    Excellence
                  </span>{' '}
                  Since 2019
                </h1>
                <p 
                  className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  We're a passionate team of developers, designers, and digital strategists who believe in the power of technology to transform businesses and create meaningful user experiences.
                </p>
              </div>

              <div 
                className="flex flex-col sm:flex-row gap-4"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <Button 
                  size="lg" 
                  className="text-white font-semibold"
                  style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                >
                  Get to Know Us
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="border-2">
                  View Our Work
                </Button>
              </div>
            </div>

            <div className="relative" data-aos="fade-left" data-aos-delay="200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1716703742287-2b06c3c6d81a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMG9mZmljZXxlbnwxfHx8fDE3NTgxODU3NTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our collaborative team workspace"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div 
                className="absolute -bottom-4 -right-4 w-20 h-20 rounded-2xl opacity-80 animate-pulse"
                style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                data-aos="zoom-in"
                data-aos-delay="500"
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            <Card 
              className="border-0 bg-white dark:bg-gray-800 shadow-xl"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <CardContent className="p-8 lg:p-12">
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    To empower businesses with innovative digital solutions that drive growth, enhance user experiences, and create lasting value. We're committed to turning your ideas into powerful, scalable technologies that make a real difference.
                  </p>
                  <div className="space-y-3">
                    {['Custom Solutions', 'Quality Assurance', 'Client Success'].map((item, index) => (
                      <div 
                        key={index} 
                        className="flex items-center space-x-3"
                        data-aos="fade-right"
                        data-aos-delay={200 + index * 100}
                      >
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-foreground font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card 
              className="border-0 bg-white dark:bg-gray-800 shadow-xl"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <CardContent className="p-8 lg:p-12">
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">Our Vision</h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    To be the leading digital transformation partner, recognized for our innovative approach, technical excellence, and unwavering commitment to client success. We envision a future where technology seamlessly enhances every business.
                  </p>
                  <div className="space-y-3">
                    {['Global Impact', 'Innovation Leadership', 'Sustainable Growth'].map((item, index) => (
                      <div 
                        key={index} 
                        className="flex items-center space-x-3"
                        data-aos="fade-left"
                        data-aos-delay={200 + index * 100}
                      >
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="text-foreground font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-4 mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-3xl lg:text-5xl font-bold">
              Our Core{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Values
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
              These principles guide everything we do and shape the way we work with our clients and each other.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 hover:-translate-y-2"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <CardContent className="p-8 text-center">
                    <div className="space-y-6">
                      <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r ${value.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-blue-600 transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-4 mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-3xl lg:text-5xl font-bold">
              Our{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Achievements
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
              Numbers that tell the story of our growth and success in the digital landscape.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className="text-center space-y-3"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {achievement.metric}
                </div>
                <div className="font-semibold text-foreground text-lg">
                  {achievement.label}
                </div>
                <div className="text-sm text-muted-foreground">
                  {achievement.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-4 mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-3xl lg:text-5xl font-bold">
              Our{' '}
              <span 
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
              >
                Development Process
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A proven step-by-step approach that ensures successful project delivery and exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {developmentProcess.map((process, index) => {
              const Icon = process.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 hover:-translate-y-2"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <CardContent className="p-8 text-center">
                    <div className="space-y-6">
                      <div className="relative">
                        <div 
                          className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                          style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                        >
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <div 
                          className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                          style={{ background: '#7C3AED' }}
                        >
                          {process.step}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                        {process.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {process.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-4 mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-3xl lg:text-5xl font-bold">
              Meet Our{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Team
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
              Talented individuals who bring diverse skills and perspectives to create exceptional digital experiences.
            </p>
          </div>

          <div 
            className="relative"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1582138825658-fb952c08b282?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbSUyMGNvZGluZ3xlbnwxfHx8fDE3NTgxNzY3Njh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Our development team collaborating"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="text-2xl font-bold mb-2">15+ Expert Professionals</h3>
              <p className="text-white/90">Developers, Designers, and Digital Strategists</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { role: 'Frontend Developers', count: '4', description: 'React, Vue, Angular experts' },
              { role: 'Backend Engineers', count: '3', description: 'Node.js, Python, Java specialists' },
              { role: 'UI/UX Designers', count: '2', description: 'Creative design professionals' }
            ].map((team, index) => (
              <Card 
                key={index} 
                className="border-0 bg-white dark:bg-gray-800 text-center hover:shadow-lg transition-shadow"
                data-aos="fade-up"
                data-aos-delay={300 + index * 100}
              >
                <CardContent className="p-8">
                  <div className="space-y-4">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {team.count}
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{team.role}</h3>
                    <p className="text-muted-foreground">{team.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      {/* <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-4 mb-16"
            data-aos="fade-up"
          >
            <h2 className="text-3xl lg:text-5xl font-bold">
              Our{' '}
              <span 
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
              >
                Development Process
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A proven step-by-step approach that ensures successful project delivery and exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {developmentProcess.map((process, index) => {
              const Icon = process.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 hover:-translate-y-2"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <CardContent className="p-8 text-center">
                    <div className="space-y-6">
                      <div className="relative">
                        <div 
                          className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                          style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                        >
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <div 
                          className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                          style={{ background: '#7C3AED' }}
                        >
                          {process.step}
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-purple-600 transition-colors">
                        {process.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {process.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section> */}
    </div>
  );
}