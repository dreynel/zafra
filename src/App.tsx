import { useCallback, useEffect, useMemo, useState } from 'react';
import { BouquetModal } from './components/BouquetModal';
import { CareAndFaq } from './components/CareAndFaq';
import { CatalogSection } from './components/CatalogSection';
import { CollectionsIntro } from './components/CollectionsIntro';
import { CustomOrderSection } from './components/CustomOrderSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { OwnerStory } from './components/OwnerStory';
import { ReelsSection } from './components/ReelsSection';
import { WishlistDrawer } from './components/WishlistDrawer';
import {
  fetchBouquets,
  fetchCollections,
  fetchFaqs,
  fetchReels,
} from './services/atelierService';
import type {
  BouquetCategory,
  BouquetItem,
  CollectionOverview,
  FaqItem,
  StudioReel,
} from './types/atelier';

const STORAGE_KEY = 'zafra_saved_bouquets';

export function App() {
  const [bouquets, setBouquets] = useState<BouquetItem[]>([]);
  const [collections, setCollections] = useState<CollectionOverview[]>([]);
  const [reels, setReels] = useState<StudioReel[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);

  const [activeCategory, setActiveCategory] = useState<'all' | BouquetCategory>('all');
  const [selectedBouquet, setSelectedBouquet] = useState<BouquetItem | null>(null);
  const [bagOpen, setBagOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchBouquets(),
      fetchCollections(),
      fetchReels(),
      fetchFaqs(),
    ]).then(([b, c, r, f]) => {
      if (!active) return;
      setBouquets(b);
      setCollections(c);
      setReels(r);
      setFaqs(f);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota / privacy restrictions
    }
  }, [savedIds]);

  const savedBouquets = useMemo(
    () => bouquets.filter((b) => savedIds.includes(b.id)),
    [bouquets, savedIds],
  );

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const removeSaved = useCallback((id: string) => {
    setSavedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const clearSaved = useCallback(() => setSavedIds([]), []);

  const handleCommissionStyle = useCallback((item: BouquetItem) => {
    setSavedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
    setTimeout(() => {
      document.getElementById('commission')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const handleNavigateModal = useCallback(
    (direction: -1 | 1) => {
      if (!selectedBouquet || bouquets.length === 0) return;
      const pool =
        activeCategory === 'all'
          ? bouquets
          : bouquets.filter((b) => b.category === activeCategory);
      const idx = pool.findIndex((b) => b.id === selectedBouquet.id);
      if (idx === -1) return;
      const next = pool[(idx + direction + pool.length) % pool.length];
      setSelectedBouquet(next);
    },
    [selectedBouquet, bouquets, activeCategory],
  );

  return (
    <div className="min-h-svh bg-ivory text-obsidian">
      <a
        href="#lookbook"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-velvet focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-ivory"
      >
        Skip to lookbook
      </a>

      <Header savedCount={savedIds.length} onOpenBag={() => setBagOpen(true)} />

      <main>
        <Hero />
        <MarqueeStrip />
        <CollectionsIntro
          collections={collections}
          onSelectCategory={(category) => setActiveCategory(category)}
        />
        <CatalogSection
          bouquets={bouquets}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onSelectBouquet={setSelectedBouquet}
        />
        <ReelsSection reels={reels} />
        <OwnerStory />
        <CustomOrderSection
          savedBouquets={savedBouquets}
          onRemoveSaved={removeSaved}
          onClearSaved={clearSaved}
        />
        <CareAndFaq faqs={faqs} />
      </main>

      <Footer />

      <BouquetModal
        bouquet={selectedBouquet}
        isSaved={selectedBouquet ? savedIds.includes(selectedBouquet.id) : false}
        onClose={() => setSelectedBouquet(null)}
        onToggleSave={toggleSave}
        onCommissionStyle={handleCommissionStyle}
        onNavigate={handleNavigateModal}
      />

      <WishlistDrawer
        open={bagOpen}
        items={savedBouquets}
        onClose={() => setBagOpen(false)}
        onRemove={removeSaved}
        onClearAll={clearSaved}
        onInspect={(item) => setSelectedBouquet(item)}
        onBrowseLookbook={() =>
          document.getElementById('lookbook')?.scrollIntoView({ behavior: 'smooth' })
        }
        onProceedToCommission={() =>
          document.getElementById('commission')?.scrollIntoView({ behavior: 'smooth' })
        }
      />
    </div>
  );
}

export default App;
