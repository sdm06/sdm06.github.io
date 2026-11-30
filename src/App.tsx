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
      <a
        className="fixed left-4 top-[-100px] z-[100] rounded-md bg-accent px-4 py-2.5 text-accent-contrast transition-[top] focus:top-4"
        href="#main"
      >
        Skip to content
      </a>
      <Header />
      <main className="relative z-10" id="main">
        <Hero />
        <Overview />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
