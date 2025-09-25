import { Card, CardContent } from './ui/card';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'CEO, TechStart Inc.',
      image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBlbnRyZXByZW5ldXIlMjBleGVjdXRpdmV8ZW58MXx8fHwxNzU4MjE3NDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      content: 'Working with DigitalPro transformed our business operations completely. Their custom software solution increased our efficiency by 300% and provided insights we never had before.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      title: 'CTO, InnovateLabs',
      image: 'https://images.unsplash.com/photo-1425421669292-0c3da3b8f529?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbnxlbnwxfHx8fDE3NTgxNDc1MDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      content: 'The mobile app they developed for us has been a game-changer. The user experience is exceptional, and the performance metrics exceed all our expectations. Highly recommended!',
      rating: 5
    },
    {
      name: 'Emily Rodriguez',
      title: 'Founder, GrowthPilot',
      image: 'https://images.unsplash.com/photo-1739298061757-7a3339cee982?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc1ODE2NTA4OXww&ixlib=rb-4.1.0&q=80&w=1080',
      content: 'Their team delivered our e-commerce platform ahead of schedule and under budget. The quality of work and attention to detail is unmatched. We\'ve seen 250% growth since launch.',
      rating: 5
    }
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div 
          className="text-center space-y-4 mb-12 lg:mb-16"
          data-aos="fade-up"
        >
          <h2 className="text-3xl lg:text-5xl font-bold">
            What Our{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about their experience working with us.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800 hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <CardContent className="p-6 lg:p-8">
                <div className="space-y-6">
                  {/* Rating */}
                  <div 
                    className="flex space-x-1"
                    data-aos="fade-right"
                    data-aos-delay={index * 200 + 100}
                  >
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="h-5 w-5 fill-yellow-400 text-yellow-400" 
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote 
                    className="text-muted-foreground leading-relaxed"
                    data-aos="fade-up"
                    data-aos-delay={index * 200 + 200}
                  >
                    "{testimonial.content}"
                  </blockquote>

                  {/* Author */}
                  <div 
                    className="flex items-center space-x-4"
                    data-aos="fade-left"
                    data-aos-delay={index * 200 + 300}
                  >
                    <div className="relative">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-100 dark:ring-blue-900"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.title}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div 
          className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-16"
          data-aos="fade-up"
          data-aos-delay="800"
        >
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="900"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              98%
            </div>
            <div className="text-sm text-muted-foreground">Client Satisfaction</div>
          </div>
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="1000"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              150+
            </div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="1100"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              4.9/5
            </div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="1200"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              95%
            </div>
            <div className="text-sm text-muted-foreground">Repeat Clients</div>
          </div>
        </div>
      </div>
    </section>
  );
}