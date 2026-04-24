/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar, Footer } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { ProductPage } from './components/ProductPage';
import { ForumPage } from './components/ForumPage';

export default function App() {
  const [view, setView] = useState('home');

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      <Navbar view={view} setView={setView} />
      
      <main className="flex-grow">
        {view === 'home' && <LandingPage />}
        {view === 'product' && <ProductPage />}
        {view === 'forum' && <ForumPage />}
      </main>

      <Footer view={view} />
    </div>
  );
}
