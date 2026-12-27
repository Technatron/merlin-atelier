import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import Collections from '@/components/Collections';
import EditorialStory from '@/components/EditorialStory';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-primary font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedProducts />
        <Collections />
        <EditorialStory />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
