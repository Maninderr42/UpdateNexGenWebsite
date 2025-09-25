import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  CheckCircle, 
  Code, 
  Smartphone, 
  Cloud, 
  Database, 
  Shield, 
  Zap,
  Play,
  Users,
  Clock,
  Target,
  Globe,
  BarChart3,
  Lock,
  Award,
  TrendingUp,
  Layers
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useEffect } from 'react';

interface ServiceDetailProps {
  serviceId: string;
  onBack: () => void;
}

export function ServiceDetail({ serviceId, onBack }: ServiceDetailProps) {
  useEffect(() => {
    // Initialize AOS for service detail page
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
  }, [serviceId]);

  const services = {
    'custom-software': {
      icon: Code,
      title: 'Custom Software Development',
      subtitle: 'Tailored Solutions for Your Business',
      description: 'Create bespoke software applications that perfectly align with your unique business processes and objectives. Our custom development approach ensures scalability, maintainability, and optimal performance.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbXxlbnwxfHx8fDE3NTgxNzk4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-blue-500 to-blue-600',
      detailedDescription: `Our custom software development service transforms your unique business requirements into powerful, scalable applications. We don't believe in one-size-fits-all solutions. Instead, we work closely with you to understand your specific needs, workflows, and objectives to create software that truly serves your business.

      From initial concept to deployment and beyond, we handle every aspect of the development process. Our experienced team uses modern technologies and proven methodologies to deliver robust, maintainable software that grows with your business. Whether you need a complex enterprise system, a specialized tool, or a complete digital transformation, we have the expertise to make it happen.

      We focus on creating intuitive user experiences while ensuring the underlying architecture is solid, secure, and performant. Our solutions integrate seamlessly with your existing systems and can be easily modified or extended as your needs evolve.`,
      technologies: [
        { name: 'React/Next.js', description: 'Modern frontend development with server-side rendering and optimal performance' },
        { name: 'Node.js/Express', description: 'Scalable backend development with JavaScript runtime and robust framework' },
        { name: 'Python/Django', description: 'Rapid development with clean, pragmatic design and extensive libraries' },
        { name: 'Java/Spring Boot', description: 'Enterprise-grade backend development with dependency injection and security' },
        { name: 'PostgreSQL/MongoDB', description: 'Reliable relational and NoSQL databases for data persistence' },
        { name: 'AWS/Azure Cloud', description: 'Cloud deployment with auto-scaling, monitoring, and high availability' },
        { name: 'Docker/Kubernetes', description: 'Containerization and orchestration for consistent deployments' },
        { name: 'Redis/ElasticSearch', description: 'Caching and search solutions for enhanced performance' }
      ],
      features: [
        'Requirements Analysis & System Design',
        'Full-Stack Web Application Development',
        'Enterprise Software Solutions',
        'Legacy System Modernization',
        'API Development & Third-party Integrations',
        'Database Design & Optimization',
        'Automated Testing & Quality Assurance',
        'DevOps & CI/CD Pipeline Setup',
        'Performance Optimization & Scaling',
        'Security Implementation & Compliance',
        'Documentation & Training',
        'Ongoing Maintenance & Support'
      ],
      process: [
        {
          step: '01',
          title: 'Discovery & Requirements Analysis',
          description: 'We conduct comprehensive workshops to understand your business needs, current challenges, and future goals. This includes stakeholder interviews, process mapping, and technical requirement gathering.'
        },
        {
          step: '02',
          title: 'System Architecture & Design',
          description: 'Our architects design scalable, maintainable system architecture considering your current infrastructure, security requirements, and growth projections.'
        },
        {
          step: '03',
          title: 'Development & Implementation',
          description: 'Using agile methodologies, we develop your solution in iterative sprints with regular demonstrations and feedback incorporation.'
        },
        {
          step: '04',
          title: 'Quality Assurance & Testing',
          description: 'Comprehensive testing including unit tests, integration tests, performance testing, and user acceptance testing to ensure reliability.'
        },
        {
          step: '05',
          title: 'Deployment & Go-Live',
          description: 'Smooth deployment to production with rollback plans, monitoring setup, and post-deployment validation.'
        },
        {
          step: '06',
          title: 'Training & Knowledge Transfer',
          description: 'Complete documentation, user training, and knowledge transfer to ensure your team can effectively use and maintain the system.'
        }
      ],
      stats: [
        { number: '200+', label: 'Custom Solutions Delivered' },
        { number: '95%', label: 'On-Time Delivery Rate' },
        { number: '5+', label: 'Years Average Experience' },
        { number: '24/7', label: 'Support Available' }
      ]
    },
    'mobile-app': {
      icon: Smartphone,
      title: 'Mobile App Development',
      subtitle: 'Native & Cross-Platform Excellence',
      description: 'Create powerful, user-friendly mobile applications that engage your audience and drive business growth across iOS and Android platforms with cutting-edge features and optimal performance.',
      image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU4MTc5ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-green-500 to-green-600',
      detailedDescription: `Transform your ideas into powerful mobile experiences that users love. Our mobile app development service covers the entire spectrum from concept to deployment, ensuring your app stands out in the competitive mobile marketplace.

      We specialize in both native and cross-platform development, choosing the right approach based on your specific requirements, target audience, and budget. Our apps are designed with user experience at the forefront, featuring intuitive interfaces, smooth animations, and robust performance across all devices.

      Whether you need a consumer-facing app, enterprise mobility solution, or innovative startup product, we have the expertise to bring your vision to life. We handle everything from initial design and development to app store optimization and post-launch support.`,
      technologies: [
        { name: 'React Native', description: 'Cross-platform development with native performance and shared codebase' },
        { name: 'Flutter', description: 'Google\'s UI toolkit for beautiful, compiled applications for mobile, web, and desktop' },
        { name: 'Swift/iOS', description: 'Native iOS development for optimal performance and platform-specific features' },
        { name: 'Kotlin/Android', description: 'Modern Android development with concise, expressive code' },
        { name: 'Firebase/Supabase', description: 'Backend-as-a-Service for authentication, database, and cloud functions' },
        { name: 'Redux/MobX', description: 'State management solutions for predictable application state' },
        { name: 'Push Notifications', description: 'Engage users with targeted, timely notifications across platforms' },
        { name: 'App Analytics', description: 'Track user behavior and app performance with comprehensive analytics' }
      ],
      features: [
        'Native iOS & Android Development',
        'Cross-Platform Solutions (React Native/Flutter)',
        'UI/UX Design & Prototyping',
        'Real-time Features & Synchronization',
        'Offline Functionality & Data Caching',
        'Push Notifications & Messaging',
        'In-App Purchases & Subscriptions',
        'Social Media & Third-party Integrations',
        'Geolocation & Maps Integration',
        'Biometric Authentication',
        'App Store Optimization (ASO)',
        'Analytics & Performance Monitoring',
        'Beta Testing & QA',
        'Post-Launch Support & Updates'
      ],
      process: [
        {
          step: '01',
          title: 'Strategy & Planning',
          description: 'We analyze your target market, define user personas, and create a comprehensive mobile strategy including platform selection and feature prioritization.'
        },
        {
          step: '02',
          title: 'UI/UX Design',
          description: 'Our designers create stunning, intuitive interfaces following platform-specific guidelines while maintaining your brand identity.'
        },
        {
          step: '03',
          title: 'Development & Integration',
          description: 'Expert developers build your app using the latest technologies, integrating essential features and third-party services.'
        },
        {
          step: '04',
          title: 'Testing & Quality Assurance',
          description: 'Rigorous testing across multiple devices and scenarios ensures your app performs flawlessly in real-world conditions.'
        },
        {
          step: '05',
          title: 'App Store Deployment',
          description: 'We handle the complete app store submission process, including compliance checks and optimization for maximum visibility.'
        },
        {
          step: '06',
          title: 'Launch Support & Optimization',
          description: 'Post-launch monitoring, user feedback analysis, and continuous optimization to improve user engagement and retention.'
        }
      ],
      stats: [
        { number: '150+', label: 'Apps Launched' },
        { number: '4.8★', label: 'Average App Rating' },
        { number: '5M+', label: 'Total Downloads' },
        { number: '98%', label: 'Client Satisfaction' }
      ]
    },
    'web-development': {
      icon: Globe,
      title: 'Web Development',
      subtitle: 'Modern, Responsive & High-Performance',
      description: 'Build stunning, responsive web applications and websites that engage users, drive conversions, and provide exceptional user experiences across all devices and platforms.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NTgxNzk4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-purple-500 to-purple-600',
      detailedDescription: `Create powerful web experiences that captivate users and drive business results. Our web development service combines cutting-edge technology with proven design principles to deliver websites and web applications that perform exceptionally across all devices and browsers.

      We specialize in modern frameworks and technologies that ensure your web presence is fast, secure, and scalable. From simple landing pages to complex web applications, we build solutions that not only look great but also provide intuitive user experiences and achieve your business objectives.

      Our approach emphasizes performance optimization, SEO best practices, and accessibility standards to ensure your web application reaches the widest possible audience and ranks well in search engines.`,
      technologies: [
        { name: 'React/Next.js', description: 'Modern React framework with server-side rendering and optimal performance' },
        { name: 'Vue.js/Nuxt.js', description: 'Progressive framework for building user interfaces with excellent developer experience' },
        { name: 'Angular', description: 'Platform for building mobile and desktop web applications with TypeScript' },
        { name: 'Node.js/Express', description: 'JavaScript runtime for building fast, scalable network applications' },
        { name: 'WordPress/Headless CMS', description: 'Content management solutions for dynamic, easy-to-manage websites' },
        { name: 'Tailwind CSS', description: 'Utility-first CSS framework for rapid UI development' },
        { name: 'GraphQL/REST APIs', description: 'Efficient data fetching and API development for seamless integrations' },
        { name: 'Vercel/Netlify', description: 'Modern deployment platforms for fast, global content delivery' }
      ],
      features: [
        'Responsive Web Design & Development',
        'Progressive Web Applications (PWA)',
        'E-commerce Platform Development',
        'Content Management Systems',
        'Custom Web Applications',
        'Landing Page Optimization',
        'SEO & Performance Optimization',
        'Cross-Browser Compatibility',
        'Accessibility (WCAG) Compliance',
        'Third-party Integrations',
        'Analytics & Conversion Tracking',
        'SSL Security & HTTPS Implementation',
        'Content Delivery Network (CDN) Setup',
        'Ongoing Maintenance & Updates'
      ],
      process: [
        {
          step: '01',
          title: 'Planning & Strategy',
          description: 'We define project scope, target audience, and technical requirements while creating detailed wireframes and user journey maps.'
        },
        {
          step: '02',
          title: 'Design & Prototyping',
          description: 'Our designers create compelling visual designs and interactive prototypes that align with your brand and user expectations.'
        },
        {
          step: '03',
          title: 'Frontend Development',
          description: 'Expert developers build responsive, interactive user interfaces using modern frameworks and best practices.'
        },
        {
          step: '04',
          title: 'Backend Development',
          description: 'Robust server-side development including database design, API creation, and third-party service integrations.'
        },
        {
          step: '05',
          title: 'Testing & Optimization',
          description: 'Comprehensive testing across devices and browsers, plus performance optimization for fast loading times.'
        },
        {
          step: '06',
          title: 'Launch & Maintenance',
          description: 'Smooth deployment to production with ongoing monitoring, security updates, and feature enhancements.'
        }
      ],
      stats: [
        { number: '300+', label: 'Websites Delivered' },
        { number: '2.5s', label: 'Average Load Time' },
        { number: '99.9%', label: 'Uptime Guarantee' },
        { number: '150%', label: 'Average Traffic Increase' }
      ]
    },
    'data-analytics': {
      icon: BarChart3,
      title: 'Data Analytics & Business Intelligence',
      subtitle: 'Transform Data Into Strategic Insights',
      description: 'Unlock the power of your data with advanced analytics and business intelligence solutions that provide actionable insights to drive informed decision-making and business growth.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1ODE3OTg2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-orange-500 to-orange-600',
      detailedDescription: `Transform your raw data into powerful business insights that drive strategic decisions and competitive advantage. Our data analytics and business intelligence service helps organizations make sense of their data through sophisticated analysis, visualization, and predictive modeling.

      We work with businesses of all sizes to implement comprehensive data strategies that collect, process, and analyze information from multiple sources. Our solutions provide real-time insights, identify trends and patterns, and predict future outcomes to help you stay ahead of the competition.

      From data warehousing and ETL processes to machine learning models and interactive dashboards, we provide end-to-end analytics solutions that turn your data into your most valuable business asset.`,
      technologies: [
        { name: 'Python/R', description: 'Advanced statistical analysis and machine learning with pandas, scikit-learn, and R' },
        { name: 'Tableau/Power BI', description: 'Interactive data visualization and business intelligence dashboards' },
        { name: 'Apache Spark', description: 'Large-scale data processing and analytics for big data workloads' },
        { name: 'TensorFlow/PyTorch', description: 'Deep learning and neural networks for advanced predictive analytics' },
        { name: 'SQL/NoSQL Databases', description: 'Data storage and querying with PostgreSQL, MongoDB, and specialized databases' },
        { name: 'AWS/Azure Analytics', description: 'Cloud-based analytics platforms and data lakes for scalable processing' },
        { name: 'Apache Airflow', description: 'Workflow orchestration and data pipeline automation' },
        { name: 'Elasticsearch/Kibana', description: 'Real-time search and analytics with powerful visualization capabilities' }
      ],
      features: [
        'Data Strategy & Architecture Planning',
        'ETL/ELT Pipeline Development',
        'Data Warehousing & Lake Implementation',
        'Interactive Dashboard Creation',
        'Predictive Analytics & Machine Learning',
        'Real-time Data Processing',
        'Statistical Analysis & Reporting',
        'Data Quality Assessment & Cleansing',
        'KPI Tracking & Performance Metrics',
        'Customer Segmentation & Analysis',
        'Fraud Detection & Risk Analysis',
        'Market Research & Competitive Intelligence',
        'Data Governance & Compliance',
        'Training & Knowledge Transfer'
      ],
      process: [
        {
          step: '01',
          title: 'Data Assessment & Strategy',
          description: 'We evaluate your current data landscape, identify opportunities, and develop a comprehensive analytics strategy aligned with business objectives.'
        },
        {
          step: '02',
          title: 'Data Architecture Design',
          description: 'Design scalable data infrastructure including data lakes, warehouses, and processing pipelines for optimal performance.'
        },
        {
          step: '03',
          title: 'Data Integration & Processing',
          description: 'Implement ETL processes to collect, clean, and transform data from multiple sources into a unified, analysis-ready format.'
        },
        {
          step: '04',
          title: 'Analytics & Modeling',
          description: 'Develop statistical models, machine learning algorithms, and analytical frameworks to extract meaningful insights.'
        },
        {
          step: '05',
          title: 'Visualization & Reporting',
          description: 'Create interactive dashboards and automated reports that make complex data insights accessible to stakeholders.'
        },
        {
          step: '06',
          title: 'Optimization & Scaling',
          description: 'Continuous monitoring, model refinement, and scaling to ensure ongoing accuracy and performance improvements.'
        }
      ],
      stats: [
        { number: '100+', label: 'Analytics Projects' },
        { number: '300%', label: 'Average ROI Increase' },
        { number: '50TB+', label: 'Data Processed Monthly' },
        { number: '95%', label: 'Prediction Accuracy' }
      ]
    },
    'cybersecurity': {
      icon: Lock,
      title: 'Cybersecurity Services',
      subtitle: 'Comprehensive Digital Protection',
      description: 'Protect your digital assets with enterprise-grade security solutions including threat detection, compliance management, and incident response to safeguard your business from cyber threats.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwc2VjdXJpdHl8ZW58MXx8fHwxNzU4MTc5ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-red-500 to-red-600',
      detailedDescription: `Safeguard your organization against evolving cyber threats with our comprehensive cybersecurity services. In today's digital landscape, robust security isn't optional—it's essential for business survival and growth.

      Our cybersecurity experts provide end-to-end protection through proactive threat detection, vulnerability assessments, and incident response planning. We help organizations of all sizes implement security frameworks that protect sensitive data, ensure compliance, and maintain business continuity.

      From small businesses to enterprise organizations, we tailor our security solutions to your specific risk profile and regulatory requirements, providing peace of mind so you can focus on growing your business.`,
      technologies: [
        { name: 'SIEM Solutions', description: 'Security Information and Event Management for real-time threat detection' },
        { name: 'Endpoint Protection', description: 'Advanced malware detection and response for all connected devices' },
        { name: 'Zero Trust Architecture', description: 'Never trust, always verify security model for modern network protection' },
        { name: 'Cloud Security', description: 'Comprehensive protection for AWS, Azure, and multi-cloud environments' },
        { name: 'Identity Management', description: 'Multi-factor authentication and privileged access management solutions' },
        { name: 'Vulnerability Scanners', description: 'Automated scanning and assessment tools for continuous security monitoring' },
        { name: 'Incident Response Tools', description: 'Rapid detection, containment, and recovery from security incidents' },
        { name: 'Compliance Frameworks', description: 'Implementation of GDPR, HIPAA, SOC 2, and other regulatory standards' }
      ],
      features: [
        'Security Assessment & Audit',
        'Penetration Testing & Vulnerability Assessment',
        'Incident Response Planning',
        'Security Awareness Training',
        'Compliance Management (GDPR, HIPAA, SOC 2)',
        'Network Security & Firewall Configuration',
        'Identity & Access Management',
        'Data Encryption & Protection',
        'Security Monitoring & SIEM',
        'Backup & Disaster Recovery',
        'Mobile Device Management (MDM)',
        'Email Security & Anti-Phishing',
        '24/7 Security Operations Center (SOC)',
        'Forensic Analysis & Investigation'
      ],
      process: [
        {
          step: '01',
          title: 'Security Assessment',
          description: 'Comprehensive evaluation of your current security posture, identifying vulnerabilities and risk factors across all systems and processes.'
        },
        {
          step: '02',
          title: 'Risk Analysis & Planning',
          description: 'Detailed risk assessment and development of customized security strategy based on your business requirements and threat landscape.'
        },
        {
          step: '03',
          title: 'Implementation & Deployment',
          description: 'Systematic deployment of security controls, tools, and processes with minimal disruption to business operations.'
        },
        {
          step: '04',
          title: 'Monitoring & Detection',
          description: 'Continuous monitoring for threats and anomalies with real-time alerting and automated response capabilities.'
        },
        {
          step: '05',
          title: 'Incident Response',
          description: 'Rapid response to security incidents with containment, eradication, and recovery procedures to minimize impact.'
        },
        {
          step: '06',
          title: 'Continuous Improvement',
          description: 'Regular security reviews, updates, and improvements to stay ahead of emerging threats and maintain compliance.'
        }
      ],
      stats: [
        { number: '500+', label: 'Organizations Protected' },
        { number: '99.8%', label: 'Threat Detection Rate' },
        { number: '15min', label: 'Average Response Time' },
        { number: '0', label: 'Successful Breaches' }
      ]
    },
    'cloud-solutions': {
      icon: Cloud,
      title: 'Cloud Solutions',
      subtitle: 'Scalable Infrastructure & Migration',
      description: 'Modernize your IT infrastructure with comprehensive cloud solutions including migration, optimization, and management services that reduce costs and improve scalability.',
      image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzU4MTc5ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'from-indigo-500 to-indigo-600',
      detailedDescription: `Accelerate your digital transformation with our comprehensive cloud solutions that provide scalability, flexibility, and cost-efficiency. Whether you're looking to migrate existing infrastructure or build new cloud-native applications, we provide end-to-end cloud services.

      Our cloud experts help organizations leverage the full potential of cloud computing through strategic planning, seamless migration, and ongoing optimization. We work with leading cloud providers to ensure you get the best performance, security, and value from your cloud investment.

      From initial assessment to full cloud adoption, we guide you through every step of your cloud journey, ensuring minimal disruption to your business while maximizing the benefits of cloud technology.`,
      technologies: [
        { name: 'AWS/Azure/GCP', description: 'Multi-cloud expertise across all major cloud platforms and services' },
        { name: 'Kubernetes/Docker', description: 'Container orchestration and microservices architecture for scalable applications' },
        { name: 'Infrastructure as Code', description: 'Terraform and CloudFormation for automated, repeatable infrastructure deployment' },
        { name: 'Serverless Computing', description: 'AWS Lambda, Azure Functions for event-driven, cost-effective applications' },
        { name: 'CloudFormation/ARM', description: 'Template-based infrastructure provisioning and management' },
        { name: 'CI/CD Pipelines', description: 'Automated deployment pipelines with Jenkins, GitLab, and cloud-native tools' },
        { name: 'Monitoring & Logging', description: 'CloudWatch, Azure Monitor, and Stackdriver for comprehensive observability' },
        { name: 'Backup & DR', description: 'Automated backup solutions and disaster recovery planning' }
      ],
      features: [
        'Cloud Strategy & Roadmap Development',
        'Cloud Migration & Modernization',
        'Infrastructure Architecture & Design',
        'DevOps & CI/CD Implementation',
        'Container Orchestration & Microservices',
        'Serverless Application Development',
        'Database Migration & Optimization',
        'Network & Security Configuration',
        'Cost Optimization & FinOps',
        'Disaster Recovery & Backup Solutions',
        '24/7 Monitoring & Support',
        'Performance Optimization',
        'Compliance & Governance',
        'Training & Knowledge Transfer'
      ],
      process: [
        {
          step: '01',
          title: 'Cloud Readiness Assessment',
          description: 'Comprehensive evaluation of your current infrastructure, applications, and business requirements to develop an optimal cloud strategy.'
        },
        {
          step: '02',
          title: 'Migration Planning',
          description: 'Detailed migration roadmap with timelines, resource requirements, and risk mitigation strategies for seamless transition.'
        },
        {
          step: '03',
          title: 'Infrastructure Setup',
          description: 'Design and implementation of secure, scalable cloud infrastructure using best practices and automation tools.'
        },
        {
          step: '04',
          title: 'Application Migration',
          description: 'Systematic migration of applications and data with minimal downtime and thorough testing at each stage.'
        },
        {
          step: '05',
          title: 'Optimization & Testing',
          description: 'Performance tuning, cost optimization, and comprehensive testing to ensure optimal cloud performance.'
        },
        {
          step: '06',
          title: 'Ongoing Management',
          description: 'Continuous monitoring, maintenance, and optimization to ensure peak performance and cost-effectiveness.'
        }
      ],
      stats: [
        { number: '200+', label: 'Cloud Migrations' },
        { number: '40%', label: 'Average Cost Reduction' },
        { number: '99.99%', label: 'Uptime SLA' },
        { number: '300%', label: 'Performance Improvement' }
      ]
    }
  };

  const service = services[serviceId as keyof typeof services];
  
  if (!service) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center" data-aos="fade-up">
          <h2 className="text-2xl font-bold mb-4">Service Not Found</h2>
          <Button onClick={onBack}>Back to Services</Button>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 lg:px-8 py-6" data-aos="fade-down">
      
      </div>

      {/* Hero Section */}
      <section className="pb-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center pl-10 pr-10">
            <div className="space-y-8" data-aos="fade-right">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div 
                    className="w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg"
                    style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                  >
                    <Icon className="h-10 w-10 text-white" />
                  </div>
                  <Badge 
                    className="px-6 py-3 text-base font-semibold shadow-lg"
                    style={{ 
                      background: 'linear-gradient(45deg, #7C3AED, #F97316)',
                      color: 'white'
                    }}
                  >
                    Premium Service
                  </Badge>
                </div>
                
                <h1 
                  className="text-4xl lg:text-5xl font-bold leading-tight text-gray-900 dark:text-white"
                  style={{ fontFamily: 'var(--font-family-heading)' }}
                >
                  {service.title}
                </h1>
                
                <h2 
                  className="text-xl lg:text-1xl text-gray-600 dark:text-gray-300 font-medium"
                  style={{ fontFamily: 'var(--font-family-heading)' }}
                >
                  {service.subtitle}
                </h2>
                
                <p className="text-lg lg:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {service.stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div 
                      className="text-2xl lg:text-3xl font-bold mb-2 bg-clip-text text-transparent"
                      style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                    >
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  className="text-white font-semibold text-base px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                >
                  Get Started Today
                </Button>
                <Button variant="outline" size="lg" className="border-2 text-base px-8 py-4">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
            </div>

            <div className="relative" data-aos="fade-left">
              <ImageWithFallback
                src={service.image}
                alt={service.title}
                className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-purple-500 to-orange-500 rounded-2xl opacity-20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Description */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8" data-aos="fade-up">
              <h2 
                className="text-3xl lg:text-4xl font-bold text-center text-gray-900 dark:text-white"
                style={{ fontFamily: 'var(--font-family-heading)' }}
              >
                What We Deliver
              </h2>
              <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300 leading-relaxed">
                {service.detailedDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-base lg:text-lg mb-6 leading-relaxed">
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-6 mb-16" data-aos="fade-up">
            <h2 
              className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-12"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              Technologies We Use
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We leverage cutting-edge technologies and proven frameworks to deliver robust, scalable solutions that stand the test of time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.technologies.map((tech, index) => (
              <Card 
                key={index} 
                className="border-0 bg-white dark:bg-gray-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{tech.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{tech.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-6 mb-16" data-aos="fade-up">
            <h2 
              className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-12"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              What's Included
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive features and services designed to ensure your project's success from start to finish.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
              <div 
                key={index} 
                className="flex items-start space-x-4 p-6 rounded-xl hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 hover:shadow-md"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                <span className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 pl-10 pr-10">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-6 mb-16" data-aos="fade-up">
            <h2 
              className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-12"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              Our Development Process
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A proven methodology that ensures quality delivery, clear communication, and exceptional results every time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.process.map((step, index) => (
              <Card 
                key={index} 
                className="border-0 bg-white dark:bg-gray-800 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                        style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
                      >
                        <span className="text-white font-bold text-sm">{step.step}</span>
                      </div>
                      <h3 
                        className="text-lg font-bold text-gray-900 dark:text-white"
                        style={{ fontFamily: 'var(--font-family-heading)' }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 mt-12 mb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center space-y-8 max-w-4xl mx-auto" data-aos="fade-up">
            <h2 
              className="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white"
              style={{ fontFamily: 'var(--font-family-heading)' }}
            >
              Ready to Get Started?
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Let's discuss your project requirements and how we can help bring your vision to life with our expertise and proven methodologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                size="lg"
                className="text-white font-semibold text-lg px-10 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
                style={{ background: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
              >
                <Users className="mr-3 h-6 w-6" />
                Schedule Consultation
              </Button>
              <Button variant="outline" size="lg" className="border-2 text-lg px-10 py-4">
                <Clock className="mr-3 h-6 w-6" />
                Request Quote
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}