import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';



export function Portfolio() {
  const projects = [
   
  
   

    // 🔽 Your new projects
    {
      title: 'Nexgen Innovation - Software Company',
      description:
        'A modern software solutions company website showcasing services, client success stories, and innovative digital products.',
      image: 'src/Assests/Screenshot 2025-07-09 000252.png',
      tags: ['React', 'Node.js', 'MongoDB', 'AWS'],
      category: 'Web Application',
      link: 'https://venerable-marigold-f5ad61.netlify.app/',
    },
    {
      title: 'Expiration Reminder & Inventory Manager',
      description:
        'A smart application that tracks product expiration dates, manages inventory levels, and sends timely reminders to reduce waste.',
      image: 'src/Assets/Screenshot 2025-07-31 110625.png',
      tags: ['React', 'Spring boot', 'Material Ui', 'Azure'],
      category: 'Enterprise',
      link: 'https://expirationreminder.netlify.app/',
    },
    {
      title: 'Fashion Website',
      description:
        'An e-commerce fashion platform with product browsing, stylish UI, secure checkout, and personalized shopping experiences.',
      image: 'src/Assests/Screenshot 2025-07-21 233824.png',
      tags: ['Vue.js', 'Java', 'MySQL', 'Docker'],
      category: 'E-commerce',
      link: 'https://shopify-websites.netlify.app/',
    },
    {
      title: 'Fdekivery Software',
      description:
        'A delivery management system designed for businesses to track orders, manage couriers, and optimize delivery routes efficiently.',
      image: './src/Assests/Screenshot 2025-08-28 170654.png',
      tags: ['Next.js', '.NET', 'SQL Server', 'Firebase'],
      category: 'Enterprise',
      link: 'https://maninderr42.github.io/Jan_FinalContest/',
    },
    {
      title: 'TravelBuddy App',
      description:
        'A mobile app for travelers to create itineraries, discover local attractions, and share trips with friends in real time.',
      image: 'src/Assests/Screenshot 2025-08-28 170548.png',
      tags: ['React Native', 'GraphQL', 'MongoDB', 'AWS'],
      category: 'Mobile App',
      link: '#',
    },
    {
      title: 'Employee Management System',
      description:
        'A web-based solution for managing employee records, attendance, payroll, and performance tracking to streamline HR operations.',
      image: 'https://img.heroui.chat/image/dashboard?w=600&h=400&u=7',
      tags: ['React', 'Node.js', 'TimescaleDB', 'Kubernetes'],
      category: 'Enterprise',
      link: '#',
    },
  ];

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section header */}
        <div className="text-center space-y-4 mb-12 lg:mb-16" data-aos="fade-up">
          <h2 className="text-3xl lg:text-5xl font-bold">
            Featured{' '}
            
            <span className="bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
              Work
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of successful projects that have transformed businesses and delivered exceptional results for our clients.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-3 left-3">
                  <Badge
                    className="bg-white/90 text-gray-900 hover:bg-white"
                    data-aos="fade-right"
                    data-aos-delay={index * 100 + 200}
                  >
                    {project.category}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3
                    className="text-xl font-semibold text-foreground group-hover:text-blue-600 transition-colors"
                    data-aos="fade-up"
                    data-aos-delay={index * 100 + 100}
                  >
                    {project.title}
                  </h3>
                  <p
                    className="text-muted-foreground text-sm leading-relaxed"
                    data-aos="fade-up"
                    data-aos-delay={index * 100 + 150}
                  >
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div
                    className="flex flex-wrap gap-2"
                    data-aos="fade-up"
                    data-aos-delay={index * 100 + 200}
                  >
                    {project.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="secondary"
                        className="text-xs"
                        data-aos="zoom-in"
                        data-aos-delay={index * 100 + 250 + tagIndex * 50}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div
                    className="flex gap-3 pt-2"
                    data-aos="fade-up"
                    data-aos-delay={index * 100 + 300}
                  >
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      asChild
                    >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Live
                      </a>
                    </Button>
                    <Button size="sm" variant="ghost">
                      <Github className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 lg:mt-16" data-aos="fade-up" data-aos-delay="600">
          <Button size="lg" variant="outline" className="border-2 px-8">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
