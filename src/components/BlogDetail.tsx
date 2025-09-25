import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowLeft, 
  Share2, 
  Bookmark,
  ThumbsUp,
  MessageCircle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BlogPost } from './BlogCard';

interface BlogDetailProps {
  post: BlogPost;
  onBack: () => void;
}

export function BlogDetail({ post, onBack }: BlogDetailProps) {
  // Extended content for the article
  const fullContent = `
    ${post.excerpt}

    ## Introduction

    In today's rapidly evolving technological landscape, staying ahead of the curve is crucial for businesses and developers alike. This comprehensive guide delves deep into the subject matter, providing you with actionable insights and practical strategies.

    ## Key Concepts

    Understanding the fundamental principles is essential before diving into implementation. Let's explore the core concepts that form the foundation of this topic:

    ### Technical Foundation
    - **Architecture Patterns**: Modern approaches to system design
    - **Best Practices**: Industry-standard methodologies
    - **Performance Optimization**: Techniques for maximum efficiency
    - **Security Considerations**: Protecting your applications and data

    ### Implementation Strategy

    When implementing these concepts, it's important to follow a systematic approach:

    1. **Planning Phase**: Define your objectives and requirements clearly
    2. **Design Phase**: Create a robust architecture that scales
    3. **Development Phase**: Follow best practices and coding standards
    4. **Testing Phase**: Ensure quality through comprehensive testing
    5. **Deployment Phase**: Roll out with monitoring and rollback strategies

    ## Real-World Applications

    These principles have been successfully applied across various industries:

    - **E-commerce Platforms**: Handling millions of transactions daily
    - **Healthcare Systems**: Ensuring data privacy and compliance
    - **Financial Services**: Managing high-frequency trading systems
    - **Educational Technology**: Supporting remote learning at scale

    ## Challenges and Solutions

    Every implementation comes with its unique challenges. Here are common issues and their solutions:

    ### Scalability Challenges
    As your application grows, you may encounter performance bottlenecks. The key is to design with scalability in mind from the beginning.

    ### Security Concerns
    With increasing cyber threats, security cannot be an afterthought. Implement security measures at every layer of your application.

    ### Maintenance and Updates
    Regular maintenance and updates are crucial for long-term success. Establish a clear update strategy and maintenance schedule.

    ## Future Trends

    Looking ahead, several trends are shaping the future of this field:

    - **AI Integration**: Artificial intelligence is becoming increasingly important
    - **Edge Computing**: Processing data closer to where it's generated
    - **Sustainability**: Green computing and energy-efficient solutions
    - **Automation**: Reducing manual processes through intelligent automation

    ## Conclusion

    The landscape continues to evolve rapidly, and staying informed is key to success. By implementing the strategies discussed in this article, you'll be well-positioned to leverage these technologies effectively.

    Remember that technology is just a tool – the real value comes from how you apply it to solve real business problems and create meaningful user experiences.

    ## Additional Resources

    To dive deeper into this topic, consider exploring:
    - Official documentation and guides
    - Open-source projects and repositories
    - Community forums and discussions
    - Professional training courses and certifications

    Stay curious, keep learning, and don't hesitate to experiment with new approaches. The field of technology rewards those who are willing to adapt and innovate.
  `;

  const relatedPosts = [
    {
      title: "Advanced Performance Optimization Techniques",
      excerpt: "Learn advanced strategies for optimizing application performance and user experience.",
      readTime: "7 min read"
    },
    {
      title: "Security Best Practices for Modern Applications",
      excerpt: "Essential security measures every developer should implement in their applications.",
      readTime: "5 min read"
    },
    {
      title: "The Rise of Serverless Architecture",
      excerpt: "Exploring the benefits and challenges of serverless computing in modern development.",
      readTime: "9 min read"
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Back Button */}
      <div className="container mx-auto px-4 lg:px-8 py-6">
        <Button
          variant="ghost"
          onClick={onBack}
          className="hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blog
        </Button>
      </div>

      <article className="container mx-auto px-4 lg:px-8 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="space-y-6 mb-8">
            <div className="space-y-4">
              <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300">
                {post.category}
              </Badge>
              
              <h1 className="text-3xl lg:text-5xl font-bold leading-tight text-foreground">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-4">
                <Button variant="outline" size="sm">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="mr-2 h-4 w-4" />
                  Save
                </Button>
                <Button variant="outline" size="sm">
                  <ThumbsUp className="mr-2 h-4 w-4" />
                  Like
                </Button>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="relative mb-8">
            <ImageWithFallback
              src={post.image}
              alt={post.title}
              className="w-full h-64 lg:h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <div className="space-y-6 text-foreground leading-relaxed">
              {fullContent.split('\n').map((paragraph, index) => {
                if (paragraph.trim() === '') return null;
                
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-2xl lg:text-3xl font-bold text-foreground mt-12 mb-6">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-xl lg:text-2xl font-semibold text-foreground mt-8 mb-4">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                
                if (paragraph.startsWith('- **')) {
                  return (
                    <div key={index} className="ml-4 mb-2">
                      <span className="font-semibold text-foreground">
                        {paragraph.match(/\*\*(.*?)\*\*/)?.[1]}:
                      </span>
                      <span className="text-muted-foreground ml-2">
                        {paragraph.replace(/- \*\*(.*?)\*\*: /, '')}
                      </span>
                    </div>
                  );
                }
                
                if (paragraph.match(/^\d+\./)) {
                  return (
                    <div key={index} className="ml-4 mb-2">
                      <span className="font-semibold text-blue-600">
                        {paragraph.match(/\*\*(.*?)\*\*/)?.[1]}:
                      </span>
                      <span className="text-muted-foreground ml-2">
                        {paragraph.replace(/\d+\. \*\*(.*?)\*\*: /, '')}
                      </span>
                    </div>
                  );
                }
                
                return (
                  <p key={index} className="text-muted-foreground mb-4 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="hover:bg-blue-100 hover:text-blue-700 cursor-pointer transition-colors"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="my-12" />

          {/* Author Bio */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {post.author.charAt(0)}
                </span>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {post.author}
                </h4>
                <p className="text-muted-foreground mb-4">
                  Senior Software Engineer and Technical Writer with over 8 years of experience in full-stack development. 
                  Passionate about sharing knowledge and helping developers build better software.
                </p>
                <div className="flex space-x-4">
                  <Button variant="outline" size="sm">
                    Follow
                  </Button>
                  <Button variant="ghost" size="sm">
                    View Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Comments Section */}
          <div className="mt-12">
            <div className="flex items-center space-x-4 mb-8">
              <h3 className="text-2xl font-bold text-foreground">Comments</h3>
              <Badge variant="secondary">12</Badge>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 text-center">
              <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h4 className="text-lg font-semibold text-foreground mb-2">
                Join the Discussion
              </h4>
              <p className="text-muted-foreground mb-6">
                Share your thoughts and engage with other readers.
              </p>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Add Comment
              </Button>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-foreground mb-8">Related Articles</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost, index) => (
                <div 
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-lg transition-shadow cursor-pointer border border-border"
                >
                  <h4 className="font-semibold text-foreground mb-2 line-clamp-2">
                    {relatedPost.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {relatedPost.excerpt}
                  </p>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {relatedPost.readTime}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}