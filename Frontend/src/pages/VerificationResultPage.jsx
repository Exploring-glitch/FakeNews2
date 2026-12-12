import { useState } from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import SiteFooter from '../components/site/SiteFooter';
import SiteNavbar from '../components/site/SiteNavbar';
import SubmittedContentSection from '../components/verification/SubmittedContentSection';
import SupportingSourcesSection from '../components/verification/SupportingSourcesSection';
import VerificationActions from '../components/verification/VerificationActions';
import VerificationEmptyState from '../components/verification/VerificationEmptyState';
import VerificationHeader from '../components/verification/VerificationHeader';
import VerificationResultCard from '../components/verification/VerificationResultCard';
import WhyThisResultSection from '../components/verification/WhyThisResultSection';
import {
  clearVerificationResult,
  getVerificationResult,
  loadSampleDemoResult,
  saveVerificationResult,
} from '../router/verificationResultStore';

export default function VerificationResultPage() {
  const [result, setResult] = useState(() => getVerificationResult());

  const handleLoadSample = (sampleId) => {
    const sample = loadSampleDemoResult(sampleId);
    if (!sample) return;
    saveVerificationResult(sample);
    setResult(sample);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetDemo = () => {
    clearVerificationResult();
    setResult(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      <SiteNavbar activePage="" />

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

      <Container maxWidth="md" sx={{ position: 'relative', py: { xs: 4, sm: 5, md: 6 } }}>
        {!result ? (
          <VerificationEmptyState onLoadSample={handleLoadSample} />
        ) : (
          <Stack spacing={{ xs: 2.5, sm: 3 }}>
            <VerificationHeader isDemo={Boolean(result.isDemo)} />
            <VerificationResultCard result={result} />
            <SubmittedContentSection result={result} />
            <WhyThisResultSection analysis={result.analysis} />
            <SupportingSourcesSection sources={result.sources} />
            <VerificationActions />

            {(result.sourceKind === 'sample-history' ||
              result.sourceKind === 'sample-demo' ||
              result.sourceKind === 'history-match') && (
              <Box sx={{ textAlign: 'center' }}>
                <Button
                  size="small"
                  onClick={handleResetDemo}
                  sx={{ color: '#7a7394', fontWeight: 700, borderRadius: 999 }}
                >
                  Clear demonstration preview
                </Button>
              </Box>
            )}

            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center' }}>
              Frontend preview only. KnowIT does not send submitted content to a verification server yet.
            </Typography>
          </Stack>
        )}
      </Container>

      <SiteFooter />
    </Box>
  );
}
