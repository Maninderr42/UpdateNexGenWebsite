import { Hero } from './Hero';
import { Services } from './Services';
import { WhyChooseUs } from './WhyChooseUs';
import { Portfolio } from './Portfolio';
import { Testimonials } from './Testimonials';
import { Newsletter } from './Newsletter';
import { Contact } from './Contact';

interface HomePageProps {
  onWatchDemoClick: () => void;
  onServiceClick?: (serviceId: string) => void;
}

export function HomePage({ onWatchDemoClick, onServiceClick }: HomePageProps) {
  return (
    <>
      <Hero onWatchDemoClick={onWatchDemoClick} />
      <Services onServiceClick={onServiceClick} />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <Newsletter />
    </>
  );
}