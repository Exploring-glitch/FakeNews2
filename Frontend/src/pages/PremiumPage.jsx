import { Box, Container } from '@mui/material';
import SiteFooter from '../components/site/SiteFooter';
import SiteNavbar from '../components/site/SiteNavbar';
import BenefitsSection from '../components/premium/BenefitsSection';
import ComparisonSection from '../components/premium/ComparisonSection';
import FaqSection from '../components/premium/FaqSection';
import PremiumCtaSection from '../components/premium/PremiumCtaSection';
import PremiumHero from '../components/premium/PremiumHero';
import PremiumPricingSection from '../components/premium/PremiumPricingSection';
import { goToFactCheck } from '../router/factCheckNavigation';
import { navigate, ROUTES } from '../router/hashRoute';

export default function PremiumPage() {
  const scrollToPricing = () => {
    const target = document.getElementById('premium-pricing');
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    target.focus?.({ preventScroll: true });
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      <SiteNavbar
        activePage="premium"
        onHome={() => navigate(ROUTES.home)}
        onNews={() => navigate(ROUTES.news)}
        onHistory={() => navigate(ROUTES.history)}
        onAbout={() => navigate(ROUTES.about)}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 8% 6%, rgba(231, 235, 255, 0.9) 0%, rgba(231, 235, 255, 0) 38%), radial-gradient(circle at 92% 10%, rgba(255, 231, 241, 0.85) 0%, rgba(255, 231, 241, 0) 36%), radial-gradient(circle at 50% 100%, rgba(232, 251, 243, 0.65) 0%, rgba(232, 251, 243, 0) 42%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 4, sm: 5, md: 6 } }}>
        <PremiumHero onExplorePlans={scrollToPricing} />
        <PremiumPricingSection />
        <ComparisonSection />
        <BenefitsSection />
        <FaqSection />
        <PremiumCtaSection onStartFactCheck={goToFactCheck} />
      </Container>

      <SiteFooter />
    </Box>
  );
}
