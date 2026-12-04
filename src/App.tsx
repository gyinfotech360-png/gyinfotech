/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import productsData from './data/products.json';
import { CatalogCategory, slugifyCategory } from './types/catalog';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { CategoryView } from './components/CategoryView';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

const categories: CatalogCategory[] = productsData as CatalogCategory[];

/**
 * Resolves a category from the current URL hash (e.g., #category/footwear).
 */
function getCategoryFromHash(): CatalogCategory | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#category/')) return null;
  const slug = hash.replace('#category/', '').trim();
  return categories.find((c) => slugifyCategory(c.category) === slug) ?? null;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CatalogCategory | null>(() =>
    getCategoryFromHash()
  );

  const totalItems = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.items.length, 0),
    []
  );

  // Sync browser Back/Forward navigation with selected category
  useEffect(() => {
    const handleHashChange = () => {
      const matched = getCategoryFromHash();
      setSelectedCategory(matched);
      if (matched) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectCategory = useCallback((category: CatalogCategory) => {
    const slug = slugifyCategory(category.category);
    window.location.hash = `category/${slug}`;
    setSelectedCategory(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateHome = useCallback((sectionId?: string) => {
    setSelectedCategory(null);
    if (sectionId) {
      window.location.hash = sectionId;
      // Wait one animation frame for Home sections to mount before scrolling
      requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Navbar
        onNavigateHome={handleNavigateHome}
        activeView={selectedCategory ? 'category' : 'home'}
      />

      <main className="flex-1">
        {selectedCategory ? (
          <CategoryView
            category={selectedCategory}
            allCategories={categories}
            onBackToCategories={() => handleNavigateHome('categories')}
            onSelectCategory={handleSelectCategory}
          />
        ) : (
          <div className="animate-fade-in">
            <Hero
              totalCategories={categories.length}
              totalItems={totalItems}
              onBrowseCategories={() => handleNavigateHome('categories')}
            />
            <CategoryGrid
              categories={categories}
              onSelectCategory={handleSelectCategory}
            />
            <AboutSection
              totalCategories={categories.length}
              totalItems={totalItems}
            />
            <ContactSection />
          </div>
        )}
      </main>

      <Footer onNavigateHome={handleNavigateHome} />
      <FloatingActions />
    </div>
  );
}
