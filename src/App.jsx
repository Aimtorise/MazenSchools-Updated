import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Contact from './components/Contact';
import CampusFinder from './components/CampusFinder';
import Campuses from './components/Campuses';
import Footer from './components/Footer';
import EnrollDesign1 from './components/EnrollDesign1';
import FloatingControls from './components/FloatingControls';
import Media from './components/Media';
import Blog from './components/Blog';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  // Render enrollment page (Design 1)
  if (currentPage === 'enroll-selector') {
    return (
      <>
        <EnrollDesign1 />
        <FloatingControls />
        <div style={{ textAlign: 'center', padding: '2rem', background: 'white' }}>
          <button className="btn btn-outline" onClick={handleBackToHome}>
            ← Back to Home
          </button>
        </div>
      </>
    );
  }

  // Render Campuses page
  if (currentPage === 'campuses') {
    return (
      <>
        <Header onNavigate={setCurrentPage} />
        <Campuses />
        <FloatingControls />
        <Footer />
      </>
    );
  }

  // Render Features page
  if (currentPage === 'features') {
    return (
      <>
        <Header onNavigate={setCurrentPage} />
        <Features />
        <FloatingControls />
        <Footer />
      </>
    );
  }

  // Render Contact page
  if (currentPage === 'contact') {
    return (
      <>
        <Header onNavigate={setCurrentPage} />
        <Contact />
        <FloatingControls />
        <Footer />
      </>
    );
  }

  // Render About page
  if (currentPage === 'about') {
    return (
      <>
        <Header onNavigate={setCurrentPage} />
        <About />
        <FloatingControls />
        <Footer />
      </>
    );
  }

  // Render Media page
  if (currentPage === 'media') {
    return (
      <>
        <Header onNavigate={setCurrentPage} />
        <Media />
        <FloatingControls />
        <Footer />
      </>
    );
  }

  // Render Blog page
  if (currentPage === 'blog') {
    return (
      <>
        <Header onNavigate={setCurrentPage} />
        <Blog />
        <FloatingControls />
        <Footer />
      </>
    );
  }

  // Default home page
  return (
    <div className="app">
      <Header onNavigate={setCurrentPage} />
      <main>
        <Hero onNavigate={setCurrentPage} />
        <CampusFinder onNavigate={setCurrentPage} />
      </main>
      <FloatingControls />
      <Footer />
    </div>
  );
}

export default App;
