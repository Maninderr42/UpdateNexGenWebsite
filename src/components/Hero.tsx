import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Play, Code, Smartphone, Cloud, Database, Zap, BarChart3, GitBranch, Server, Cpu, Activity } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onWatchDemoClick: () => void;
}

export function Hero({ onWatchDemoClick }: HeroProps) {
  const [currentAnimation, setCurrentAnimation] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAnimation((prev) => (prev + 1) % 3);
    }, 8000); // Change animation every 8 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative pt-20 lg:pt-24 pb-20 lg:pb-32 overflow-hidden ">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800"></div>
      
      <div className="relative container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center pl-10 pr-10 ">
          {/* Content */}
          <div className="space-y-8 lg:space-y-10" data-aos="fade-right">
            <div className="space-y-6">
              <div 
                className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium dark:bg-blue-900/30 dark:text-blue-300 mt-16"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                🚀 Transforming Digital Experiences Since 2014
              </div>
              <h1 
                className="text-5xl lg:text-6xl font-bold leading-tight"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                We Build{' '}
                <span className="bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
                Digital Products

            </span>
                {' '}
                That Power Businesses Forward
              </h1>
              <p 
                className="text-xl lg:text-1xl text-muted-foreground max-w-2xl leading-relaxed"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                Transform your ideas into powerful digital solutions. We create innovative software products that drive growth, enhance user experiences, and deliver measurable results for your business success.
              </p>
            </div>

            {/* Value Propositions */}
            <div 
              className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="flex items-center space-x-3" data-aos="fade-right" data-aos-delay="500">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-foreground font-medium">Custom Development Solutions</span>
              </div>
              <div className="flex items-center space-x-3" data-aos="fade-right" data-aos-delay="600">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-foreground font-medium">24/7 Technical Support</span>
              </div>
              <div className="flex items-center space-x-3" data-aos="fade-right" data-aos-delay="700">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-foreground font-medium">Scalable & Secure Architecture</span>
              </div>
              <div className="flex items-center space-x-3" data-aos="fade-right" data-aos-delay="800">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">✓</span>
                </div>
                <span className="text-foreground font-medium">Agile Development Process</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row gap-6"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-7 text-xl"
              >
                Start Your Project
                <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
              
            </div>

            {/* Enhanced Stats */}
           
          </div>

          {/* Modern Software Company Showcase - Cycling Animations */}
          <div className="relative" data-aos="fade-left" data-aos-delay="300">
            <div className="relative h-96 lg:h-[550px] overflow-hidden">
              
              <AnimatePresence mode="wait">
                {/* Animation 1: Code Editor & Dashboard */}
                {currentAnimation === 0 && (
                  <motion.div
                    key="animation1"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  >
                    {/* Interactive Code Editor Simulation */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.8 }}
                      className="absolute top-0 left-0 right-0 bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-700"
                    >
                      {/* Code Editor Header */}
                      <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
                        <div className="flex items-center space-x-3">
                          <div className="flex space-x-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          </div>
                          <span className="text-gray-300 text-sm font-mono">App.tsx</span>
                        </div>
                        <div className="text-xs text-gray-400 font-mono">React TypeScript</div>
                      </div>
                      
                      {/* Code Content */}
                      <div className="p-4 h-32 bg-gray-900 font-mono text-sm">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ delay: 0.5, duration: 2 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1">
                            <div>
                              <span className="text-blue-400">const</span>
                              <span className="text-yellow-300"> SoftwareCompany </span>
                              <span className="text-white">= () =&gt; &#123;</span>
                            </div>
                            <div className="ml-4 text-green-400">// Building innovative solutions</div>
                            <div className="ml-4 text-white">return (</div>
                            <div className="ml-8 text-purple-400">&lt;Innovation /&gt;</div>
                            <div className="ml-4 text-white">)</div>
                            <div className="text-white">&#125;</div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Real-time Dashboard */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                      className="absolute top-40 right-0 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-4 border border-gray-200 dark:border-gray-700 w-64"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Live Metrics</h4>
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-600 dark:text-gray-400">Active Projects</span>
                            <motion.span 
                              className="font-bold text-purple-600"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              47
                            </motion.span>
                          </div>
                          
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                            <motion.div 
                              className="bg-gradient-to-r from-purple-500 to-orange-500 h-1.5 rounded-full"
                              initial={{ width: "0%" }}
                              animate={{ width: "78%" }}
                              transition={{ delay: 1, duration: 1.5 }}
                            ></motion.div>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-600 dark:text-gray-400">Performance</span>
                            <span className="text-xs font-medium text-green-600">+23%</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Floating Tech Stack Icons */}
                    <motion.div
                      animate={{ 
                        y: [0, -15, 0],
                        rotate: [0, 5, 0]
                      }}
                      transition={{ 
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute top-16 right-16 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-bold text-xs">TS</span>
                    </motion.div>

                    <motion.div
                      animate={{ 
                        y: [0, 10, 0],
                        rotate: [0, -3, 0]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5
                      }}
                      className="absolute bottom-32 left-8 w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-bold text-xs">R</span>
                    </motion.div>

                    <motion.div
                      animate={{ 
                        y: [0, -8, 0],
                        x: [0, 5, 0]
                      }}
                      transition={{ 
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1
                      }}
                      className="absolute bottom-16 right-20 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <span className="text-white font-bold text-xs">N</span>
                    </motion.div>
                  </motion.div>
                )}

                {/* Animation 2: Service Cards Stack */}
                {currentAnimation === 1 && (
                  <motion.div
                    key="animation2"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {/* Service Cards Container */}
                    <div className="relative w-full h-full flex items-center justify-center">
                      {[
                        {
                          title: "Mobile Apps",
                          icon: "📱",
                          gradient: "from-blue-400 to-blue-600",
                          delay: 0.5,
                          position: { x: -120, y: -60, rotate: -15, z: 3 }
                        },
                        {
                          title: "Web Platforms",
                          icon: "🌐",
                          gradient: "from-purple-400 to-pink-500",
                          delay: 1,
                          position: { x: -20, y: 20, rotate: 5, z: 2 }
                        },
                        {
                          title: "Cloud Solutions",
                          icon: "☁️",
                          gradient: "from-orange-400 to-red-500",
                          delay: 1.5,
                          position: { x: 80, y: -40, rotate: 12, z: 1 }
                        },
                        {
                          title: "AI Integration",
                          icon: "🤖",
                          gradient: "from-green-400 to-emerald-600",
                          delay: 2,
                          position: { x: 40, y: 60, rotate: -8, z: 4 }
                        }
                      ].map((service, index) => (
                        <motion.div
                          key={service.title}
                          initial={{ 
                            opacity: 0, 
                            scale: 0.5,
                            x: 0,
                            y: 0,
                            rotate: 0
                          }}
                          animate={{ 
                            opacity: 1, 
                            scale: 1,
                            x: service.position.x,
                            y: service.position.y,
                            rotate: service.position.rotate
                          }}
                          transition={{ 
                            delay: service.delay, 
                            duration: 0.8,
                            type: "spring",
                            stiffness: 100,
                            damping: 15
                          }}
                          style={{ zIndex: service.position.z }}
                          className={`absolute w-56 h-36 bg-gradient-to-br ${service.gradient} rounded-2xl shadow-2xl border border-white/20 backdrop-blur-sm`}
                        >
                          <div className="p-6 h-full flex flex-col justify-between relative overflow-hidden">
                            {/* Background decoration */}
                            <div className="absolute top-4 right-4 text-4xl opacity-20">
                              {service.icon}
                            </div>
                            <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-white/10 rounded-full"></div>
                            <div className="absolute -top-4 -left-4 w-20 h-20 bg-white/5 rounded-full"></div>
                            
                            {/* Content */}
                            <div className="relative z-10">
                              <div className="text-3xl mb-2">{service.icon}</div>
                              <h3 className="text-white font-semibold text-lg leading-tight">
                                {service.title}
                              </h3>
                            </div>
                            
                            {/* Floating elements */}
                            <div className="absolute top-2 right-2 w-3 h-3 bg-white/30 rounded-full"></div>
                            <div className="absolute bottom-4 left-4 w-2 h-2 bg-white/40 rounded-full"></div>
                          </div>
                        </motion.div>
                      ))}

                      {/* Central connecting element */}
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 2.5, duration: 0.6 }}
                        className="absolute w-4 h-4 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full z-10"
                      >
                        <motion.div
                          animate={{ 
                            scale: [1, 1.5, 1],
                            opacity: [0.8, 0.3, 0.8]
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute inset-0 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full"
                        />
                      </motion.div>

                      {/* Connecting lines */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        {[
                          { from: { x: '45%', y: '40%' }, to: { x: '50%', y: '50%' } },
                          { from: { x: '48%', y: '60%' }, to: { x: '50%', y: '50%' } },
                          { from: { x: '55%', y: '45%' }, to: { x: '50%', y: '50%' } },
                          { from: { x: '52%', y: '65%' }, to: { x: '50%', y: '50%' } }
                        ].map((line, index) => (
                          <motion.line
                            key={index}
                            x1={line.from.x}
                            y1={line.from.y}
                            x2={line.to.x}
                            y2={line.to.y}
                            stroke="url(#cardGradient)"
                            strokeWidth="2"
                            opacity="0.4"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ 
                              delay: 2.8 + index * 0.1, 
                              duration: 0.8 
                            }}
                          />
                        ))}
                        <defs>
                          <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#7C3AED" />
                            <stop offset="100%" stopColor="#F97316" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                  </motion.div>
                )}

                {/* Animation 3: Digital Ecosystem */}
                {currentAnimation === 2 && (
                  <motion.div
                    key="animation3"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0"
                  >
                    {/* Central Hub */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 z-20"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-full h-full bg-gradient-to-r from-purple-500 via-blue-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl"
                      >
                        <div className="w-16 h-16 bg-white dark:bg-gray-900 rounded-full flex items-center justify-center">
                          <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Zap className="h-8 w-8 text-purple-600" />
                          </motion.div>
                        </div>
                      </motion.div>
                    </motion.div>

                    {/* Orbiting Elements */}
                    {[
                      { 
                        icon: Code, 
                        color: "from-blue-500 to-cyan-500", 
                        delay: 1, 
                        radius: 100, 
                        duration: 15,
                        label: "Development"
                      },
                      { 
                        icon: Cloud, 
                        color: "from-green-500 to-emerald-500", 
                        delay: 1.2, 
                        radius: 120, 
                        duration: 18,
                        label: "Cloud"
                      },
                      { 
                        icon: Smartphone, 
                        color: "from-orange-500 to-red-500", 
                        delay: 1.4, 
                        radius: 80, 
                        duration: 12,
                        label: "Mobile"
                      },
                      { 
                        icon: BarChart3, 
                        color: "from-purple-500 to-pink-500", 
                        delay: 1.6, 
                        radius: 140, 
                        duration: 22,
                        label: "Analytics"
                      },
                      { 
                        icon: Server, 
                        color: "from-indigo-500 to-blue-500", 
                        delay: 1.8, 
                        radius: 90, 
                        duration: 14,
                        label: "Backend"
                      },
                      { 
                        icon: Database, 
                        color: "from-teal-500 to-green-500", 
                        delay: 2, 
                        radius: 110, 
                        duration: 16,
                        label: "Database"
                      }
                    ].map((element, index) => {
                      const IconComponent = element.icon;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: element.delay, duration: 0.6 }}
                          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ 
                              duration: element.duration, 
                              repeat: Infinity, 
                              ease: "linear" 
                            }}
                            style={{ width: element.radius * 2, height: element.radius * 2 }}
                            className="relative"
                          >
                            <motion.div
                              className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r ${element.color} rounded-xl shadow-lg flex items-center justify-center cursor-pointer group`}
                              whileHover={{ scale: 1.2, y: -5 }}
                              animate={{ 
                                y: [0, -3, 0],
                                boxShadow: [
                                  "0 4px 20px rgba(0,0,0,0.1)",
                                  "0 8px 30px rgba(0,0,0,0.2)",
                                  "0 4px 20px rgba(0,0,0,0.1)"
                                ]
                              }}
                              transition={{ 
                                duration: 3,
                                repeat: Infinity,
                                delay: index * 0.5
                              }}
                            >
                              <IconComponent className="h-6 w-6 text-white" />
                              
                              {/* Tooltip */}
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                whileHover={{ opacity: 1, scale: 1, y: 0 }}
                                className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none"
                              >
                                {element.label}
                              </motion.div>
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      );
                    })}

                    {/* Energy Pulses */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={`pulse-${i}`}
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.5 + i * 0.3 }}
                      >
                        <motion.div
                          animate={{
                            scale: [0, 1.5, 0],
                            opacity: [0, 0.6, 0],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            delay: i * 0.4,
                            ease: "easeOut"
                          }}
                          className="w-40 h-40 border-2 border-purple-400 rounded-full"
                        />
                      </motion.div>
                    ))}

                    {/* Floating Particles */}
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={`particle-${i}`}
                        className="absolute w-1 h-1 bg-gradient-to-r from-purple-400 to-orange-400 rounded-full"
                        style={{
                          left: `${10 + Math.random() * 80}%`,
                          top: `${10 + Math.random() * 80}%`,
                        }}
                        animate={{
                          x: [0, Math.random() * 100 - 50],
                          y: [0, Math.random() * 100 - 50],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 4 + Math.random() * 4,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                          ease: "easeInOut"
                        }}
                      />
                    ))}

                    {/* Data Streams */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                      {[...Array(12)].map((_, i) => {
                        const angle = (i * 30) * (Math.PI / 180);
                        const startX = 50 + Math.cos(angle) * 15;
                        const startY = 50 + Math.sin(angle) * 15;
                        const endX = 50 + Math.cos(angle) * 35;
                        const endY = 50 + Math.sin(angle) * 35;
                        
                        return (
                          <motion.line
                            key={`stream-${i}`}
                            x1={`${startX}%`}
                            y1={`${startY}%`}
                            x2={`${endX}%`}
                            y2={`${endY}%`}
                            stroke="url(#streamGradient)"
                            strokeWidth="2"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ 
                              pathLength: [0, 1, 0], 
                              opacity: [0, 0.8, 0] 
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.2,
                              ease: "easeInOut"
                            }}
                          />
                        );
                      })}
                      <defs>
                        <linearGradient id="streamGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7C3AED" />
                          <stop offset="50%" stopColor="#3B82F6" />
                          <stop offset="100%" stopColor="#F97316" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Performance Metrics Overlay */}
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 3, duration: 0.8 }}
                      className="absolute top-4 right-4 bg-white/10 dark:bg-gray-800/80 backdrop-blur-md rounded-xl p-3 border border-white/20"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-xs text-gray-700 dark:text-gray-300 font-mono">System Status</span>
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">
                          <div>CPU: 23%</div>
                          <div>Memory: 67%</div>
                          <div>Network: 891 Mbps</div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animation Indicator Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {[0, 1, 2].map((index) => (
                  <motion.div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      currentAnimation === index 
                        ? 'bg-purple-500' 
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                    animate={{ 
                      scale: currentAnimation === index ? 1.2 : 1 
                    }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trusted by section */}
      
      </div>
    </section>
  );
}