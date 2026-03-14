
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import DiscoveryGrid from './components/DiscoveryGrid';
import Finishes from './components/Finishes';
import ProArea from './components/ProArea';
import ProductsGrid from './components/ProductsGrid';
import Inspiration from './components/Inspiration';
import Footer from './components/Footer';
import SearchOverlay from './components/SearchOverlay';
import ChatAssistant from './components/ChatAssistant';
import HorizontalScrollSection from './components/HorizontalScrollSection';
import MicrocementPage from './components/pages/MicrocementPage';
import FinishesPage from './components/pages/FinishesPage';
import ProductsPage from './components/pages/ProductsPage';
import InspirationPage from './components/pages/InspirationPage';
import ProPage from './components/pages/ProPage';
import WhereToBuyPage from './components/pages/WhereToBuyPage';
import ContactPage from './components/pages/ContactPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="animate-fadeIn">
            <Hero onNavigate={setCurrentPage} />
            <Manifesto />
            <HorizontalScrollSection />
            <DiscoveryGrid />
            <Finishes limit={4} />
            <ProArea />
            <ProductsGrid limit={6} />
            <Inspiration limit={6} />
          </div>
        );
      case 'microcement':
        return <MicrocementPage onNavigate={setCurrentPage} />;
      case 'finishes':
        return <FinishesPage />;
      case 'products':
        return <ProductsPage />;
      case 'inspiration':
        return <InspirationPage />;
      case 'pro':
        return <ProPage />;
      case 'buy':
        return <WhereToBuyPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <div className="pt-32 min-h-screen text-center">Section coming soon.</div>;
    }
  };

  return (
    <div className="relative selection:bg-stone-900 selection:text-white">
      <Header 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        scrolled={scrolled}
        onSearchClick={() => setSearchOpen(true)}
      />
      
      <main className="min-h-screen">
        {renderContent()}
      </main>

      <Footer onNavigate={setCurrentPage} />
      
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      
      <ChatAssistant />
      
      {/* Cookie Banner */}
      <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md bg-white p-6 shadow-2xl border border-stone-100 z-50 flex flex-col md:flex-row items-center gap-4 animate-fadeIn">
        <p className="text-[10px] tracking-wider text-stone-500 uppercase">We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.</p>
        <button onClick={(e) => (e.currentTarget.parentElement!.style.display = 'none')} className="text-[10px] tracking-widest font-semibold whitespace-nowrap px-6 py-3 border border-stone-900 hover:bg-stone-900 hover:text-white transition-all uppercase">
          ACCEPT
        </button>
      </div>
    </div>
  );
};

export default App;
