import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Mail, Phone, MapPin, Clock, Building2, Calendar, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';


interface ContactProps {
  onNavigateHome?: () => void;
}

export function Contact({ onNavigateHome }: ContactProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    details: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12"> 
        {/* Navigation Header */}
        {onNavigateHome && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
          
          </motion.div>
        )}
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Let's Start Your{' '}
            <span className="bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">
              Digital Journey
            </span>
          </motion.h1>
          
          <motion.p
            className="text-lg text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Ready to transform your business with cutting-edge technology? We're here to help you every 
            step of the way. Get in touch and let's discuss your project.
          </motion.p>
        </motion.div>

        {/* Contact Information - Top Section */}
        <motion.div
          className="max-w-6xl mx-auto mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Email Us */}
            <motion.div
              className="group relative bg-gradient-to-br from-white via-blue-50/30 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-blue-100/50 text-center overflow-hidden transition-all duration-500"
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div 
                className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-blue-500/25"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1,
                  transition: { duration: 0.5 }
                }}
              >
                <Mail className="w-8 h-8 text-white" />
                <div className="absolute inset-0 bg-blue-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </motion.div>
              
              <div className="relative">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-900 transition-colors duration-300">Email Us</h3>
                <p className="text-blue-600 font-semibold mb-3 group-hover:text-blue-700 transition-colors duration-300">hello@digitalstudio.com</p>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Send us your project details</p>
              </div>
              
              {/* Subtle animated border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-transparent to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            {/* Call Us */}
            <motion.div
              className="group relative bg-gradient-to-br from-white via-emerald-50/30 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-emerald-100/50 text-center overflow-hidden transition-all duration-500"
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div 
                className="relative w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-emerald-500/25"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1,
                  transition: { duration: 0.5 }
                }}
              >
                <Phone className="w-8 h-8 text-white" />
                <div className="absolute inset-0 bg-emerald-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </motion.div>
              
              <div className="relative">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-emerald-900 transition-colors duration-300">Call Us</h3>
                <p className="text-emerald-600 font-semibold mb-3 group-hover:text-emerald-700 transition-colors duration-300">+1 (555) 123-4567</p>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Mon-Fri from 8am to 5pm PST</p>
              </div>
              
              {/* Subtle animated border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-transparent to-emerald-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            {/* Visit Us */}
            <motion.div
              className="group relative bg-gradient-to-br from-white via-purple-50/30 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-purple-100/50 text-center overflow-hidden transition-all duration-500"
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div 
                className="relative w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-purple-500/25"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1,
                  transition: { duration: 0.5 }
                }}
              >
                <MapPin className="w-8 h-8 text-white" />
                <div className="absolute inset-0 bg-purple-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </motion.div>
              
              <div className="relative">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-purple-900 transition-colors duration-300">Visit Us</h3>
                <p className="text-purple-600 font-semibold mb-3 group-hover:text-purple-700 transition-colors duration-300">123 Tech Street, San Francisco</p>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">Our headquarters location</p>
              </div>
              
              {/* Subtle animated border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 via-transparent to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            {/* Business Time */}
            <motion.div
              className="group relative bg-gradient-to-br from-white via-orange-50/30 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-orange-100/50 text-center overflow-hidden transition-all duration-500"
              whileHover={{ 
                scale: 1.05,
                y: -10,
                transition: { type: "spring", stiffness: 300 }
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-orange-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div 
                className="relative w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:shadow-orange-500/25"
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1,
                  transition: { duration: 0.5 }
                }}
              >
                <Clock className="w-8 h-8 text-white" />
                <div className="absolute inset-0 bg-orange-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </motion.div>
              
              <div className="relative">
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-orange-900 transition-colors duration-300">Business Time</h3>
                <p className="text-orange-600 font-semibold mb-3 group-hover:text-orange-700 transition-colors duration-300">Within 24 hours</p>
                <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">We reply to all inquiries quickly</p>
              </div>
              
              {/* Subtle animated border */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/20 via-transparent to-orange-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          </div>
        </motion.div>

        {/* Contact Form - Centered */}
        <motion.div
          className="max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Tell Us About Your Project</h2>
            <p className="text-gray-600 mb-8">Fill out the form below and we'll get back to you with a custom solution proposal.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName" className="text-gray-700 font-medium">First Name *</Label>
                  <Input
                    id="firstName"
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName" className="text-gray-700 font-medium">Last Name *</Label>
                  <Input
                    id="lastName"
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email" className="text-gray-700 font-medium">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-gray-700 font-medium">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Company Name */}
              <div>
                <Label htmlFor="company" className="text-gray-700 font-medium">Company Name</Label>
                <Input
                  id="company"
                  type="text"
                  placeholder="Your Company"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500"
                />
              </div>

              {/* Project Type and Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-700 font-medium">Project Type *</Label>
                  <Select onValueChange={(value) => handleInputChange('projectType', value)}>
                    <SelectTrigger className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web-app">Web Application</SelectItem>
                      <SelectItem value="mobile-app">Mobile Application</SelectItem>
                      <SelectItem value="website">Website</SelectItem>
                      <SelectItem value="ecommerce">E-commerce</SelectItem>
                      <SelectItem value="ai-solution">AI Solution</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-gray-700 font-medium">Budget Range</Label>
                  <Select onValueChange={(value) => handleInputChange('budget', value)}>
                    <SelectTrigger className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-10k">Under $10k</SelectItem>
                      <SelectItem value="10k-25k">$10k - $25k</SelectItem>
                      <SelectItem value="25k-50k">$25k - $50k</SelectItem>
                      <SelectItem value="50k-100k">$50k - $100k</SelectItem>
                      <SelectItem value="100k-plus">$100k+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Project Details */}
              <div>
                <Label htmlFor="details" className="text-gray-700 font-medium">Project Details *</Label>
                <Textarea
                  id="details"
                  placeholder="Tell us more about your project, goals, and specific requirements..."
                  value={formData.details}
                  onChange={(e) => handleInputChange('details', e.target.value)}
                  className="mt-1 border-gray-200 focus:border-purple-500 focus:ring-purple-500 min-h-[120px]"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white py-3 text-lg font-medium"
              >
                Send Project Details
              </Button>
            </form>

            <p className="text-sm text-gray-500 text-center mt-4">
              We'll respond within 24h and discuss your project information.
            </p>
          </div>
        </motion.div>

        {/* Need Immediate Assistance - Bottom Section */}
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <motion.div
            className="bg-gradient-to-r from-purple-600 to-orange-500 rounded-xl p-8 text-white text-center mb-6"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <h3 className="font-semibold text-xl mb-3">Need Immediate Assistance?</h3>
            <p className="text-purple-100 mb-6">
              Schedule a free consultation call with our experts and get personalized solutions for your project.
            </p>
            <Button
              variant="secondary"
              className="w-full bg-white text-purple-600 hover:bg-purple-50 font-medium py-3"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book A Call
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}