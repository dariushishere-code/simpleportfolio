import Background from './Background';
import Header from './Header';
import Footer from './Footer';
import MusicPlayer from './MusicPlayer';
import { useSpotlight } from './useSpotlight';

export default function Layout({ children }) {
  useSpotlight();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Background />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MusicPlayer />
    </>
  );
}
