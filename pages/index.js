import SEO from '../components/SEO';
import Layout from '../components/Layout';
import ScrollRail from '../components/ScrollRail';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Work from '../components/Work';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <>
      <SEO />
      <ScrollRail />
      <Layout>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Contact />
      </Layout>
    </>
  );
}
