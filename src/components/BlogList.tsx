import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { BlogCard, BlogPost } from './BlogCard';

interface BlogListProps {
  onReadPost: (post: BlogPost) => void;
}

export function BlogList({ onReadPost }: BlogListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Mock blog data
  const blogPosts: BlogPost[] = [
    {
      id: '1',
      title: 'The Future of AI in Software Development: Transforming How We Code',
      excerpt: 'Artificial Intelligence is revolutionizing software development. From code generation to bug detection, explore how AI tools are changing the development landscape and what it means for developers.',
      content: 'Full article content here...',
      author: 'Sarah Johnson',
      date: 'Dec 15, 2024',
      readTime: '8 min read',
      category: 'AI & Machine Learning',
      image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTgxMzA4Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['AI', 'Development', 'Future Tech', 'Automation']
    },
    {
      id: '2',
      title: 'Cloud Migration Strategies: A Complete Guide for Modern Businesses',
      excerpt: 'Moving to the cloud can be complex. This comprehensive guide covers planning, execution, and optimization strategies for successful cloud migration projects.',
      content: 'Full article content here...',
      author: 'Michael Chen',
      date: 'Dec 12, 2024',
      readTime: '12 min read',
      category: 'Cloud Computing',
      image: 'https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzU4MTQ4MzM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Cloud', 'Migration', 'AWS', 'Strategy']
    },
    {
      id: '3',
      title: 'Cybersecurity Best Practices for Small to Medium Businesses',
      excerpt: 'Protect your business from cyber threats with these essential security practices. Learn about common vulnerabilities and how to defend against them.',
      content: 'Full article content here...',
      author: 'Emily Rodriguez',
      date: 'Dec 10, 2024',
      readTime: '6 min read',
      category: 'Cybersecurity',
      image: 'https://images.unsplash.com/photo-1654588831193-0285dab84d5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMHByb3RlY3Rpb258ZW58MXx8fHwxNzU4MTc2NjE3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Security', 'SMB', 'Best Practices', 'Protection']
    },
    {
      id: '4',
      title: 'React 19 Features: What Every Developer Should Know',
      excerpt: 'React 19 brings exciting new features and improvements. Discover the latest additions including Server Components, Actions, and performance enhancements.',
      content: 'Full article content here...',
      author: 'David Kim',
      date: 'Dec 8, 2024',
      readTime: '10 min read',
      category: 'Web Development',
      image: 'https://images.unsplash.com/photo-1522798435862-6283b845139c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwd3JpdGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU4MTg5ODc5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['React', 'JavaScript', 'Frontend', 'Framework']
    },
    {
      id: '5',
      title: 'Mobile App Performance Optimization: Tips and Techniques',
      excerpt: 'Improve your mobile app performance with proven optimization techniques. Learn about memory management, rendering optimization, and user experience improvements.',
      content: 'Full article content here...',
      author: 'Lisa Wong',
      date: 'Dec 5, 2024',
      readTime: '9 min read',
      category: 'Mobile Development',
      image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU4MTc5ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Mobile', 'Performance', 'Optimization', 'UX']
    },
    {
      id: '6',
      title: 'Building Scalable Microservices Architecture',
      excerpt: 'Design and implement microservices that scale. This guide covers architecture patterns, communication strategies, and deployment best practices.',
      content: 'Full article content here...',
      author: 'Alex Thompson',
      date: 'Dec 3, 2024',
      readTime: '15 min read',
      category: 'Architecture',
      image: 'https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG91ZCUyMGNvbXB1dGluZyUyMHNlcnZlcnN8ZW58MXx8fHwxNzU4MTQ4MzM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tags: ['Microservices', 'Architecture', 'Scalability', 'Backend']
    }
  ];

  const categories = ['All', 'AI & Machine Learning', 'Cloud Computing', 'Cybersecurity', 'Web Development', 'Mobile Development', 'Architecture'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen mt-20">
      {/* Hero Section */}
      <section className="relative pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800"></div>
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-6 mb-12"
            data-aos="fade-up"
          >
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Our{' '}
              <span 
  className="bg-clip-text text-transparent"
  style={{ backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }}
>
  Blog
</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay updated with the latest insights, trends, and best practices in software development, technology, and digital innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="pb-8">
  <div className="container mx-auto px-4 lg:px-8">
    <div 
      className="flex flex-col items-center justify-center gap-6 text-center"
      data-aos="fade-up"
      data-aos-delay="200"
    >
      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search articles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 bg-white dark:bg-gray-800"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category, index) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className={
              selectedCategory === category
                ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                : ""
            }
style={
  selectedCategory === category

 ? { backgroundImage: 'linear-gradient(45deg, #7C3AED, #F97316)' }
  : {}
}

            data-aos="fade-up"
            data-aos-delay={300 + index * 50}
          >
            {category}
          </Button>
        ))}
      </div>
    </div>
  </div>
</section>


      {/* Blog Posts */}
      <section className="pb-16 lg:pb-24">
        <div className="container mx-auto px-4 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div 
              className="text-center py-16"
              data-aos="fade-up"
            >
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search terms or filters.</p>
            </div>
          ) : (
            <>
              <div className="space-y-8 lg:space-y-12 max-w-6xl mx-auto">
                {filteredPosts.map((post, index) => (
                  <div
                    key={post.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100 dark:border-gray-700 mx-4 lg:mx-8"
                    onClick={() => onReadPost(post)}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div className="flex flex-col lg:flex-row h-full">
                      {/* Image Section */}
                      <div className="lg:w-2/5 xl:w-1/3">
                        <div className="relative h-64 lg:h-full min-h-[280px]">
                          <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <div className="absolute top-4 left-4">
                            <Badge 
                              variant="secondary" 
                              className="bg-white/90 text-gray-800 hover:bg-white font-medium"
                            >
                              {post.category}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="lg:w-3/5 xl:w-2/3 p-6 lg:p-8 xl:p-10 flex flex-col justify-between">
                        <div className="space-y-4 lg:space-y-6">
                          {/* Meta Info */}
                          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <span className="font-medium text-gray-700 dark:text-gray-300">{post.author}</span>
                            <span>•</span>
                            <span>{post.date}</span>
                            <span>•</span>
                            <span>{post.readTime}</span>
                          </div>

                          {/* Title */}
                          <h3 className="text-xl lg:text-2xl xl:text-3xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300 leading-tight">
                            {post.title}
                          </h3>

                          {/* Excerpt */}
                          <p className="text-base lg:text-lg text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>

                          {/* Tags */}
                          <div className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 4).map((tag, tagIndex) => (
                              <span
                                key={tagIndex}
                                className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm rounded-full font-medium"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Read More */}
                        <div className="mt-6 lg:mt-8">
                          <div className="inline-flex items-center text-purple-600 dark:text-purple-400 font-semibold group-hover:text-orange-500 transition-colors duration-300">
                            <span>Read Full Article</span>
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More */}
              <div 
                className="text-center mt-12"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <Button variant="outline" size="lg" className="border-2">
                  Load More Articles
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div 
            className="text-center space-y-6 max-w-2xl mx-auto"
            data-aos="fade-up"
          >
            <h2 className="text-3xl lg:text-4xl font-bold">
              Stay{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Updated
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Subscribe to our newsletter and get the latest tech insights delivered to your inbox.
            </p>
            <div 
              className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-white dark:bg-gray-800"
              />
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}