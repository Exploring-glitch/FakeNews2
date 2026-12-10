import { Box, Container } from '@mui/material';
import SiteFooter from '../components/site/SiteFooter';
import SiteNavbar from '../components/site/SiteNavbar';
import AboutCtaSection from '../components/about/AboutCtaSection';
import AboutHero from '../components/about/AboutHero';
import FeaturesSection from '../components/about/FeaturesSection';
import HowItWorksSection from '../components/about/HowItWorksSection';
import LanguagesSection from '../components/about/LanguagesSection';
import MissionVisionSection from '../components/about/MissionVisionSection';
import ProblemSection from '../components/about/ProblemSection';
import TechnologySection from '../components/about/TechnologySection';
import WhatIsKnowIT from '../components/about/WhatIsKnowIT';
import { goToFactCheck } from '../router/factCheckNavigation';
import { navigate, ROUTES } from '../router/hashRoute';

export default function AboutPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      <SiteNavbar
        activePage="about"
        onHome={() => navigate(ROUTES.home)}
        onNews={() => navigate(ROUTES.news)}
        onHistory={() => navigate(ROUTES.history)}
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
        <AboutHero onStartFactCheck={goToFactCheck} />
        <WhatIsKnowIT />
        <ProblemSection />
        <MissionVisionSection />
        <HowItWorksSection />
        <LanguagesSection />
        <TechnologySection />
        <FeaturesSection />
        <AboutCtaSection onCheckInformation={goToFactCheck} />
      </Container>

      <SiteFooter />
    </Box>
  );
}
