import '@/styles/globals.css';
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

export default function App({ Component, pageProps }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip" href="#main">Skip to content</a>
        <NavBar />
        <main id="main"><Component {...pageProps} /></main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
