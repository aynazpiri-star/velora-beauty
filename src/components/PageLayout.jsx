import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

export default function PageLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-sand">
      <SiteHeader variant="page" />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
