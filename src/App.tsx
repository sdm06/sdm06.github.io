import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Overview } from './components/Overview';
import { PixelField } from './components/PixelField';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <>
      <PixelField />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main className="site-main" id="main">
        <Hero />
        <Overview />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
