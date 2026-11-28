import Hero from '../sections/Hero';
import ValueStrip from '../sections/ValueStrip';
import FeaturedCollection from '../sections/FeaturedCollection';
import CategoryTiles from '../sections/CategoryTiles';
import Editorial from '../sections/Editorial';
import NewsletterCTA from '../sections/NewsletterCTA';
import SiteFooter from '../components/SiteFooter';

export default function Home() {
  return (
    <div className="bg-sand">
      <Hero />
      <main>
        <ValueStrip />
        <FeaturedCollection />
        <CategoryTiles />
        <Editorial />
        <NewsletterCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
