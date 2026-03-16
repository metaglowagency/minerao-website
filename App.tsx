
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
import ComparisonSlider from './components/ComparisonSlider';
import MicrocementPage from './components/pages/MicrocementPage';
import FinishesPage from './components/pages/FinishesPage';
import ProductsPage from './components/pages/ProductsPage';
import InspirationPage from './components/pages/InspirationPage';
import ProPage from './components/pages/ProPage';
import WhereToBuyPage from './components/pages/WhereToBuyPage';
import ContactPage from './components/pages/ContactPage';
import { Page, Language } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [lang, setLang] = useState<Language>('fr'); 
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="animate-fadeIn">
            <Hero onNavigate={setCurrentPage} lang={lang} />
            <Manifesto lang={lang} />
            <HorizontalScrollSection lang={lang} onNavigate={setCurrentPage} />
            <DiscoveryGrid lang={lang} onNavigate={setCurrentPage} />
            <ComparisonSlider lang={lang} />
            <Finishes limit={4} lang={lang} />
            <ProArea lang={lang} onNavigate={setCurrentPage} />
            <ProductsGrid limit={6} lang={lang} onNavigate={setCurrentPage} />
            <Inspiration limit={6} lang={lang} />
          </div>
        );
      case 'microcement':
        return <MicrocementPage onNavigate={setCurrentPage} lang={lang} />;
      case 'finishes':
        return <FinishesPage lang={lang} />;
      case 'products':
        return <ProductsPage lang={lang} />;
      case 'inspiration':
        return <InspirationPage lang={lang} />;
      case 'pro':
        return <ProPage lang={lang} />;
      case 'buy':
        return <WhereToBuyPage lang={lang} />;
      case 'contact':
        return <ContactPage lang={lang} />;
      default:
        return <div className="pt-32 min-h-screen text-center">Section coming soon.</div>;
    }
  };

  return (
    <div className="relative selection:bg-stone-900 selection:text-white bg-stone-50 transition-colors duration-700">
      <Header 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        scrolled={scrolled}
        lang={lang}
        onLanguageChange={setLang}
        onSearchClick={() => setSearchOpen(true)}
      />
      
      <main className="min-h-screen">
        {renderContent()}
      </main>

      <Footer onNavigate={setCurrentPage} lang={lang} />
      
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} lang={lang} />}
      
      <ChatAssistant lang={lang} />
      
      <div className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md bg-white p-6 shadow-2xl border border-stone-100 z-50 flex flex-col md:flex-row items-center gap-4 animate-fadeIn">
        <p className="text-[10px] tracking-wider text-stone-500 uppercase">
          {lang === 'fr' ? "Nous utilisons des cookies pour améliorer votre expérience. En continuant à visiter ce site, vous acceptez notre utilisation des cookies." : "We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies."}
        </p>
        <button onClick={(e) => (e.currentTarget.parentElement!.style.display = 'none')} className="text-[10px] tracking-widest font-semibold whitespace-nowrap px-6 py-3 border border-stone-900 hover:bg-stone-900 hover:text-white transition-all uppercase">
          OK
        </button>
      </div>
    </div>
  );
};

export default App;
