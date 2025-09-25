export function Technologies() {
  const technologies = [
    {
      name: 'React',
      logo: '⚛️',
      description: 'Modern frontend library for building interactive user interfaces'
    },
    {
      name: 'Node.js',
      logo: '🟢',
      description: 'Server-side JavaScript runtime for scalable applications'
    },
    {
      name: 'Python',
      logo: '🐍',
      description: 'Versatile programming language for web and data applications'
    },
    {
      name: 'AWS',
      logo: '☁️',
      description: 'Cloud computing platform for reliable and scalable infrastructure'
    },
    {
      name: 'Docker',
      logo: '🐳',
      description: 'Containerization platform for consistent deployment environments'
    },
    {
      name: 'MongoDB',
      logo: '🍃',
      description: 'NoSQL database for flexible and scalable data storage'
    },
    {
      name: 'TypeScript',
      logo: '📘',
      description: 'Strongly typed JavaScript for better code quality and maintainability'
    },
    {
      name: 'GraphQL',
      logo: '📊',
      description: 'Query language for APIs with precise data fetching capabilities'
    }
  ];

  return (
    <section id="technologies" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div 
          className="text-center space-y-4 mb-12 lg:mb-16"
          data-aos="fade-up"
        >
          <h2 className="text-3xl lg:text-5xl font-bold">
            Cutting-Edge{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            We leverage the latest technologies and frameworks to build robust, scalable, and future-proof solutions for your business.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 lg:gap-8">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-800 rounded-2xl p-6 lg:p-8 text-center hover:shadow-xl transition-all duration-300 border border-border hover:-translate-y-2 hover:border-blue-200 dark:hover:border-blue-800"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="space-y-4">
                <div className="text-4xl lg:text-5xl group-hover:scale-110 transition-transform duration-300">
                  {tech.logo}
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-blue-600 transition-colors">
                  {tech.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Technology stats */}
        <div 
          className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="700"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              20+
            </div>
            <div className="text-sm text-muted-foreground">Technologies Mastered</div>
          </div>
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="800"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              99.9%
            </div>
            <div className="text-sm text-muted-foreground">Uptime Guarantee</div>
          </div>
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="900"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              24/7
            </div>
            <div className="text-sm text-muted-foreground">Technical Support</div>
          </div>
          <div 
            className="text-center space-y-2"
            data-aos="zoom-in"
            data-aos-delay="1000"
          >
            <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              50+
            </div>
            <div className="text-sm text-muted-foreground">Integrations Available</div>
          </div>
        </div>
      </div>
    </section>
  );
}