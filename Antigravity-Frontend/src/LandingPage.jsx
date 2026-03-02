import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './LandingPage.css';

gsap.registerPlugin(useGSAP);

const LandingPage = () => {
  const container = useRef();

  useGSAP(() => {
    gsap.from('.word-animate, .word-anything', {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power4.out',
      delay: 0.2
    });

    gsap.from('.flower-deco', {
      scale: 0,
      rotation: -180,
      duration: 1.5,
      ease: 'elastic.out(1, 0.5)',
      delay: 0.6
    });

    gsap.from('.squiggle-deco', {
      scaleY: 0,
      transformOrigin: "bottom center",
      duration: 1,
      ease: 'power3.out',
      delay: 0.8
    });

    gsap.from('.dash-deco', {
      x: -50,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      delay: 1
    });
  }, { scope: container });

  return (
    <div className="landing-page" ref={container}>
      {/* Header */}
      <header className="header">
        <div className="logo-container">
          <a href="/" className="logo">GSAP</a>
        </div>
        
        <nav className="nav-links">
          <a href="#tools" className="nav-link">Tools</a>
          <a href="#showcase" className="nav-link">Showcase</a>
          <a href="#community" className="nav-link">Community</a>
          <a href="#learn" className="nav-link">Learn GSAP</a>
          <a href="#docs" className="nav-link">Docs</a>
          <a href="#demos" className="nav-link">Demos</a>
        </nav>

        <div className="header-actions">
          <a href="#login" className="login-link">Login/Create Account</a>
          <button className="btn-get-gsap">
            Get GSAP
          </button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="hero">
        <h1 className="hero-title">
          <span className="word-animate">
            <svg className="flower-deco" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Top Right Petal (Orange gradient) */}
              <path d="M100 100 Q150 20 200 50 Q180 100 100 100" fill="url(#paint0_linear)"/>
              {/* Bottom Left Petal (Purple/Pink gradient) */}
              <path d="M100 100 Q50 180 0 150 Q20 100 100 100" fill="url(#paint1_linear)"/>
              {/* Center Dot */}
              <circle cx="150" cy="150" r="15" fill="#f4f5f0" />
              
              <defs>
                <linearGradient id="paint0_linear" x1="100" y1="100" x2="180" y2="40" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F9A05E"/>
                  <stop offset="1" stopColor="#E26618"/>
                </linearGradient>
                <linearGradient id="paint1_linear" x1="100" y1="100" x2="20" y2="160" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#D582F9"/>
                  <stop offset="1" stopColor="#FBBCE6"/>
                </linearGradient>
              </defs>
            </svg>
            Animate
          </span>
          <span className="word-anything">
            anyth<span style={{ position: 'relative' }}>i
              <svg className="squiggle-deco" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M50 0 C0 30, 100 70, 50 100 C0 130, 100 170, 50 200" stroke="url(#paint2_linear)" strokeWidth="30" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="paint2_linear" x1="0" y1="0" x2="100" y2="200" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#9C63F5"/>
                    <stop offset="0.5" stopColor="#D582F9"/>
                    <stop offset="1" stopColor="#F9A05E"/>
                  </linearGradient>
                </defs>
              </svg>
            </span>ng
            <div className="dash-deco"></div>
          </span>
        </h1>

        {/* Footer Elements inside Hero */}
        <div className="hero-footer">
          <div className="description-box">
            <span className="bracket left">{'{'}</span>
            <p>GSAP &ndash; A wildly robust JavaScript animation<br/>library built for professionals</p>
            <span className="bracket right">{'}'}</span>
          </div>
          
          <button className="btn-get-gsap-large">
            Get GSAP
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="8 12 12 16 16 12"></polyline>
              <line x1="12" y1="8" x2="12" y2="16"></line>
            </svg>
          </button>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
