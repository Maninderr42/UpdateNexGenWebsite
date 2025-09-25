import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { About } from './components/About';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import { Services } from './components/Services';
import { ServiceDetail } from './components/ServiceDetail';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Career } from './components/Career';
import { Footer } from './components/Footer';
import { ConsultDialog } from './components/ConsultDialog';
import { VideoDialog } from './components/VideoDialog';
import { BlogPost } from './components/BlogCard';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [consultDialogOpen, setConsultDialogOpen] = useState(false);
  const [videoDialogOpen, setVideoDialogOpen] = useState(false);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // Initialize AOS globally for the entire application
  useEffect(() => {
    const initAOS = async () => {
      const AOS = (await import('aos')).default;
      await import('aos/dist/aos.css');
      AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100,
        disable: false,
        startEvent: 'DOMContentLoaded',
      });
    };
    initAOS();
  }, []);

  // Refresh AOS when page changes to ensure animations work on new content
  useEffect(() => {
    const refreshAOS = async () => {
      const AOS = (await import('aos')).default;
      AOS.refresh();
    };
    refreshAOS();
  }, [currentPage, selectedBlogPost, selectedService]);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    setSelectedBlogPost(null);
    setSelectedService(null);
  };

  const handleBlogPostRead = (post: BlogPost) => {
    setSelectedBlogPost(post);
  };

  const handleBlogBack = () => {
    setSelectedBlogPost(null);
  };

  const handleServiceClick = (serviceId: string) => {
    setSelectedService(serviceId);
    setCurrentPage('service-detail');
  };

  const handleServiceBack = () => {
    setSelectedService(null);
    setCurrentPage('services');
  };

  const renderCurrentPage = () => {
    if (currentPage === 'blog' && selectedBlogPost) {
      return <BlogDetail post={selectedBlogPost} onBack={handleBlogBack} />;
    }

    if (currentPage === 'service-detail' && selectedService) {
      return <ServiceDetail serviceId={selectedService} onBack={handleServiceBack} />;
    }

    switch (currentPage) {
      case 'home':
        return (
          <HomePage 
            onWatchDemoClick={() => setVideoDialogOpen(true)} 
            onServiceClick={handleServiceClick}
          />
        );
      case 'about':
        return <About />;
      case 'blog':
        return <BlogList onReadPost={handleBlogPostRead} />;
      case 'services':
        return (
          <div className="pt-20">
            <Services onServiceClick={handleServiceClick} />
          </div>
        );
      case 'portfolio':
        return (
          <div className="pt-20">
            <Portfolio />
          </div>
        );
      case 'career':
        return <Career />;
      case 'contact':
        return (
          <div className="pt-20">
            <Contact />
          </div>
        );
      default:
        return (
          <HomePage 
            onWatchDemoClick={() => setVideoDialogOpen(true)} 
            onServiceClick={handleServiceClick}
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      <Header 
        onConsultClick={() => setConsultDialogOpen(true)}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
      <main>
        {renderCurrentPage()}
      </main>
      <Footer />
      
      <ConsultDialog 
        open={consultDialogOpen} 
        onOpenChange={setConsultDialogOpen} 
      />
      
      <VideoDialog 
        open={videoDialogOpen} 
        onOpenChange={setVideoDialogOpen} 
      />
    </div>
  );
}