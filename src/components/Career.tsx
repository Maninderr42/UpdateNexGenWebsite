import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  MapPin, 
  Clock, 
  Users, 
  Briefcase, 
  Heart, 
  Coffee,
  Laptop,
  ArrowRight,
  CheckCircle,
  Search
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Career() {
  const openPositions = [
    {
      id: '1',
      title: 'Partnerships Manager',
      department: 'Business Development',
      type: 'Full-time',
      location: 'Remote / New York',
      experience: '3-5 years',
      description: 'Lead strategic partnerships and business development initiatives to drive company growth and expand our market presence.',
      requirements: [
        'Bachelor\'s degree in Business, Marketing, or related field',
        'Minimum 3 years in partnership management or business development',
        'Strong negotiation and relationship-building skills',
        'Experience with CRM systems and partnership tools',
        'Excellent communication and presentation abilities'
      ],
      responsibilities: [
        'Identify and develop strategic partnership opportunities',
        'Negotiate partnership agreements and contracts',
        'Manage partner relationships and ensure mutual success',
        'Collaborate with sales and marketing teams',
        'Track partnership performance and ROI metrics'
      ],
      benefits: ['Health Insurance', 'Stock Options', 'Flexible Schedule', 'Professional Development'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: '2',
      title: 'UX/UI Designer',
      department: 'Design',
      type: 'Full-time',
      location: 'San Francisco / Remote',
      experience: '2-4 years',
      description: 'Create intuitive and engaging user experiences for our digital products while maintaining design consistency across all platforms.',
      requirements: [
        'Bachelor\'s degree in Design, HCI, or related field',
        'Proficiency in Figma, Sketch, Adobe Creative Suite',
        'Strong portfolio demonstrating UX/UI design skills',
        'Understanding of user-centered design principles',
        'Experience with prototyping and usability testing'
      ],
      responsibilities: [
        'Design user interfaces for web and mobile applications',
        'Conduct user research and usability testing',
        'Create wireframes, prototypes, and design systems',
        'Collaborate with developers and product managers',
        'Maintain and evolve design standards and guidelines'
      ],
      benefits: ['Health & Dental', 'Creative Budget', 'Conference Attendance', 'Wellness Program'],
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const companyBenefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, mental health support, and wellness programs.'
    },
    {
      icon: Laptop,
      title: 'Remote Flexibility',
      description: 'Work from anywhere with flexible hours and modern equipment provided.'
    },
    {
      icon: Coffee,
      title: 'Learning & Growth',
      description: 'Professional development budget, conference attendance, and skill advancement.'
    },
    {
      icon: Users,
      title: 'Great Culture',
      description: 'Collaborative environment with team events, celebrations, and inclusive culture.'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-orange-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900"></div>
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center px-8">
            <div className="space-y-8" data-aos="fade-right">
              <div className="space-y-6">
                <Badge 
                  className="px-4 py-2 text-sm font-medium shadow-lg"
                  style={{ 
                    background: 'linear-gradient(45deg, #7C3AED, #F97316)',
                    color: 'white'
                  }}
                  data-aos="fade-up"
                >
                  Join Our Team
                </Badge>
                
                <h1 
                  className="text-3xl lg:text-5xl font-bold leading-tight"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  Build Your Career with{' '}
                  <span 
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                  >
                    DigitalPro
                  </span>
                </h1>
                
                <p 
                  className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
                  data-aos="fade-up"
                  data-aos-delay="200"
                >
                  Join a team of passionate innovators who are shaping the future of digital experiences. 
                  We're looking for talented individuals to help us build amazing products and grow together.
                </p>
              </div>

              <div 
                className="grid grid-cols-2 gap-6"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="text-center" data-aos="zoom-in" data-aos-delay="400">
                  <div 
                    className="text-2xl font-bold mb-1 bg-clip-text text-transparent"
                    style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                  >
                    50+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Team Members</div>
                </div>
                <div className="text-center" data-aos="zoom-in" data-aos-delay="500">
                  <div 
                    className="text-2xl font-bold mb-1 bg-clip-text text-transparent"
                    style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                  >
                    15+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Countries</div>
                </div>
              </div>

              <Button 
                size="lg"
                className="text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
                style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                data-aos="fade-up"
                data-aos-delay="600"
              >
                View Open Positions
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="relative" data-aos="fade-left" data-aos-delay="300">
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1716703742287-2b06c3c6d81a"
                  alt="Our team collaborating"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Benefits */}
      <section className="py-16 lg:py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-4 mb-12"
            data-aos="fade-up"
          >
            <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Why Work With Us?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We believe in creating an environment where our team can thrive personally and professionally.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card 
                  key={index} 
                  className="border-0 bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow"
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 100}
                >
                  <CardContent className="p-6 text-center">
                    <div className="space-y-4">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto"
                        style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                      >
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{benefit.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{benefit.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Search Bar */}
          <div 
            className="mt-16 max-w-md mx-auto"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search job positions..."
                className="pl-10 h-12 shadow-lg border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-4 mb-12"
            data-aos="fade-up"
          >
            <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Open Positions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore our current openings and find the perfect role to advance your career.
            </p>
          </div>

          <div className="space-y-8">
            {openPositions.map((position, index) => (
              <Card 
                key={position.id} 
                className="border-0 bg-white dark:bg-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={200 + index * 200}
              >
                <CardContent className="p-0">
                  <div className="p-8">
                    <div className="space-y-6">
                      {/* Header */}
                      <div 
                        className="flex flex-wrap items-start justify-between gap-4"
                        data-aos="fade-right"
                        data-aos-delay={300 + index * 200}
                      >
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {position.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Briefcase className="h-4 w-4" />
                              <span>{position.department}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{position.type}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>{position.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p 
                        className="text-gray-600 dark:text-gray-300 leading-relaxed"
                        data-aos="fade-up"
                        data-aos-delay={350 + index * 200}
                      >
                        {position.description}
                      </p>

                      {/* Requirements */}
                      <div 
                        className="space-y-3"
                        data-aos="fade-up"
                        data-aos-delay={400 + index * 200}
                      >
                        <h4 className="font-semibold text-gray-900 dark:text-white">Key Requirements:</h4>
                        <ul className="space-y-1">
                          {position.requirements.slice(0, 3).map((req, reqIndex) => (
                            <li 
                              key={reqIndex} 
                              className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300"
                              data-aos="fade-right"
                              data-aos-delay={450 + index * 200 + reqIndex * 50}
                            >
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Benefits */}
                      <div 
                        className="flex flex-wrap gap-2"
                        data-aos="fade-up"
                        data-aos-delay={500 + index * 200}
                      >
                        {position.benefits.map((benefit, benefitIndex) => (
                          <Badge 
                            key={benefitIndex} 
                            variant="outline" 
                            className="text-xs shadow-sm"
                            data-aos="zoom-in"
                            data-aos-delay={550 + index * 200 + benefitIndex * 50}
                          >
                            {benefit}
                          </Badge>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div 
                        className="flex flex-col sm:flex-row gap-3 pt-4"
                        data-aos="fade-up"
                        data-aos-delay={600 + index * 200}
                      >
                        <Button 
                          className="text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
                          style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                        >
                          Apply Now
                        </Button>
                        
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-8 max-w-3xl mx-auto"
            data-aos="fade-up"
          >
            <h2 className="text-2xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Don't See the Perfect Role?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              We're always looking for exceptional talent. Send us your resume and let us know how you'd like to contribute to our mission.
            </p>
            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <Button 
                size="lg"
                className="text-white font-semibold shadow-lg hover:shadow-xl transition-shadow"
                style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
              >
                Send Your Resume
              </Button>
              <Button variant="outline" size="lg" className="border-2 shadow-md hover:shadow-lg transition-shadow">
                Contact HR Team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}