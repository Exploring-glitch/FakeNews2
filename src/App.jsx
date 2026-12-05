import { useMemo, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import GppGoodIcon from '@mui/icons-material/GppGood';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import SearchIcon from '@mui/icons-material/Search';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';

const features = [
  {
    title: 'Smart Scan',
    description: 'Spot sensational language and suspicious patterns in seconds.',
    icon: <SearchIcon />,
    color: '#dce9f8',
  },
  {
    title: 'Source Signals',
    description: 'Check credibility cues before a headline spreads too far.',
    icon: <TravelExploreIcon />,
    color: '#fde7eb',
  },
  {
    title: 'Clear Verdicts',
    description: 'Get an easy-to-read result with simple trust indicators.',
    icon: <FactCheckIcon />,
    color: '#e8f7ef',
  },
];

const steps = [
  { label: 'Paste a headline or story', detail: 'Drop in the news text you want to verify.' },
  { label: 'Run the check', detail: 'We look for tone, claims, and trust signals.' },
  { label: 'Read the result', detail: 'See a friendly verdict and what to watch out for.' },
];

const suspiciousWords = ['breaking', 'shocking', 'secret', 'banned', 'miracle', 'you won\'t believe', 'exposed', 'instantly'];

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);

  const charCount = text.trim().length;

  const helper = useMemo(() => {
    if (!charCount) return 'Try a headline like “Breaking: Miracle cure doctors don’t want you to know!”';
    if (charCount < 20) return 'Add a bit more text for a better demo result.';
    return 'Ready to scan for common misinformation signals.';
  }, [charCount]);

  const handleCheck = () => {
    const value = text.trim().toLowerCase();
    if (!value) {
      setResult({ label: 'Waiting for input', tone: 'info', score: 0, message: 'Paste a headline or article snippet to get a demo credibility check.' });
      return;
    }

    const hits = suspiciousWords.filter((word) => value.includes(word));
    const exclamationCount = (value.match(/!/g) || []).length;
    const allCaps = /[A-Z]{5,}/.test(text);
    let score = 82 - hits.length * 10 - exclamationCount * 5 - (allCaps ? 8 : 0);
    score = Math.max(18, Math.min(96, score));

    if (score >= 70) {
      setResult({
        label: 'Looks Mostly Credible',
        tone: 'success',
        score,
        message: hits.length
          ? `Mostly calm language, but we spotted a few sensational cues (${hits.slice(0, 2).join(', ')}).`
          : 'The text looks fairly balanced based on this simple demo check.',
      });
    } else if (score >= 45) {
      setResult({
        label: 'Needs a Closer Look',
        tone: 'warning',
        score,
        message: `Some attention-grabbing signals were found${hits.length ? `: ${hits.slice(0, 3).join(', ')}` : ''}. Verify with trusted sources.`,
      });
    } else {
      setResult({
        label: 'High Fake-News Risk',
        tone: 'error',
        score,
        message: `Strong sensational patterns detected${hits.length ? ` (${hits.slice(0, 3).join(', ')})` : ''}. Double-check before sharing.`,
      });
    }
  };

  const scoreColor = result?.tone === 'success' ? '#7ec8a0' : result?.tone === 'warning' ? '#f2c98a' : result?.tone === 'error' ? '#f29a9a' : '#cfd8e3';

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(251, 248, 255, 0.85)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid',
          borderColor: '#efeaf7',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '12px',
                display: 'grid',
                placeItems: 'center',
                bgcolor: '#f6d9e3',
                color: '#8a5b6a',
              }}
            >
              <GppGoodIcon fontSize="small" />
            </Box>
            <Typography variant="h6" color="text.primary">
              TruthBloom
            </Typography>
          </Stack>
          <Chip
            icon={<AutoAwesomeIcon />}
            label="Fake news detector"
            sx={{ bgcolor: '#eef4ff', color: '#5f77a6', fontWeight: 600 }}
          />
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          background: 'linear-gradient(180deg, #f8f1fb 0%, #f6f9ff 45%, #fbf8ff 100%)',
          pt: { xs: 6, md: 10 },
          pb: { xs: 6, md: 8 },
        }}
      >
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={5} alignItems="center">
            <Box sx={{ flex: 1 }}>
              <Chip
                label="✨ Spot the spin. Trust the facts."
                sx={{ mb: 2, bgcolor: '#fff0f4', color: '#b06b7c', fontWeight: 600 }}
              />
              <Typography variant="h2" component="h1" color="text.primary" sx={{ fontSize: { xs: '2.2rem', md: '3.6rem' }, mb: 2 }}>
                Don&apos;t let fake news{' '}
                <Box component="span" sx={{ color: '#8aa6d6' }}>
                  bloom.
                </Box>
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, maxWidth: 620, lineHeight: 1.7, mb: 3 }}>
                TruthBloom helps you pause, check, and share smarter. Paste a headline or story and get a quick,
                friendly credibility check in a calm pastel space.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<SearchIcon />}
                  onClick={() => document.getElementById('checker')?.scrollIntoView({ behavior: 'smooth' })}
                  sx={{ px: 3, py: 1.2, boxShadow: 'none' }}
                >
                  Check a headline
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{ px: 3, py: 1.2, borderColor: '#d7cfee', color: '#6f6c8f', bgcolor: '#ffffff80' }}
                  onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  See how it works
                </Button>
              </Stack>
              <Stack direction="row" spacing={2} sx={{ mt: 4, flexWrap: 'wrap' }}>
                {['Fast demo check', 'Pastel-calm UI', 'Built with React + MUI'].map((item) => (
                  <Typography key={item} variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#f2a7b3' }} />
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Box>

            <Paper
              elevation={0}
              sx={{
                flex: 1,
                width: '100%',
                p: { xs: 3, md: 4 },
                borderRadius: 6,
                border: '1px solid #efe6f5',
                background: 'linear-gradient(180deg, #ffffff 0%, #fff9fc 100%)',
                boxShadow: '0 20px 60px rgba(171, 153, 196, 0.18)',
              }}
            >
              <Stack spacing={2}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <NewspaperIcon sx={{ color: '#9aaed3' }} />
                  <Typography variant="subtitle1" fontWeight={700}>
                    Before you share, pause &amp; verify
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  Misinformation often sounds urgent, emotional, or “too wild to be true.” A quick check can stop the spread.
                </Typography>
                <Stack spacing={1.2}>
                  {[
                    { text: 'Sensational wording', value: 78, color: '#f2a7b3' },
                    { text: 'Emotional tone', value: 64, color: '#f2c98a' },
                    { text: 'Trust signals', value: 86, color: '#a9d8bf' },
                  ].map((row) => (
                    <Box key={row.text}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="caption" color="text.secondary">{row.text}</Typography>
                        <Typography variant="caption" color="text.secondary">{row.value}%</Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={row.value}
                        sx={{
                          height: 8,
                          borderRadius: 999,
                          bgcolor: '#f3eef8',
                          '& .MuiLinearProgress-bar': { bgcolor: row.color, borderRadius: 999 },
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: '#f3f8ff', border: '1px dashed #d7e5f7' }}>
                  <Typography variant="body2" color="text.secondary">
                    <strong style={{ color: '#5f77a6' }}>Tip:</strong> Real news can be surprising — but reliable stories usually show sources, context, and calm language.
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Stack>
        </Container>
      </Box>

      <Container id="checker" maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Stack spacing={2} sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.5 }}>
            Try the demo checker
          </Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.9rem', md: '2.8rem' } }}>
            Is this headline trustworthy?
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            Paste a news headline or a short snippet below. This demo uses simple language cues to show how a detector might flag suspicious content.
          </Typography>
        </Stack>

        <Paper elevation={0} sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 5, border: '1px solid #ece7f5', bgcolor: '#ffffff' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
            <Box sx={{ flex: 1.2 }}>
              <TextField
                fullWidth
                multiline
                minRows={6}
                label="Paste headline or news text"
                placeholder="e.g. Breaking: Shocking secret cure exposed!!!"
                value={text}
                onChange={(e) => setText(e.target.value)}
                helperText={helper}
              />
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="contained" size="large" onClick={handleCheck} startIcon={<FactCheckIcon />} sx={{ boxShadow: 'none' }}>
                  Check credibility
                </Button>
                <Button
                  variant="text"
                  size="large"
                  onClick={() => { setText(''); setResult(null); }}
                  sx={{ color: 'text.secondary' }}
                >
                  Clear
                </Button>
              </Stack>
            </Box>

            <Box sx={{ flex: 0.8 }}>
              <Paper
                elevation={0}
                sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: 4,
                  bgcolor: '#fbfaff',
                  border: '1px solid #efeaf7',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                  Demo result
                </Typography>
                {result ? (
                  <Stack spacing={2}>
                    <Chip
                      label={result.label}
                      sx={{
                        alignSelf: 'flex-start',
                        bgcolor: result.tone === 'success' ? '#e8f7ef' : result.tone === 'warning' ? '#fff6e3' : result.tone === 'error' ? '#fdebec' : '#eef4ff',
                        color: '#4f4a66',
                        fontWeight: 700,
                      }}
                    />
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="body2" color="text.secondary">Credibility score</Typography>
                        <Typography variant="body2" fontWeight={700}>{result.score}%</Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={result.score}
                        sx={{
                          height: 10,
                          borderRadius: 999,
                          bgcolor: '#efeaf5',
                          '& .MuiLinearProgress-bar': { bgcolor: scoreColor, borderRadius: 999 },
                        }}
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                      {result.message}
                    </Typography>
                  </Stack>
                ) : (
                  <Stack spacing={1.5}>
                    <Typography variant="h6">Your result will appear here</Typography>
                    <Typography variant="body2" color="text.secondary">
                      We’ll show a simple credibility score and a friendly explanation based on the text you enter.
                    </Typography>
                  </Stack>
                )}
              </Paper>
            </Box>
          </Stack>
        </Paper>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
          * Demo only. For real-world decisions, verify with trusted sources.
        </Typography>
      </Container>

      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f7f5ff' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.6rem' }, mb: 1, textAlign: 'center' }}>
            Why people love TruthBloom
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, textAlign: 'center' }}>
            Catchy, calm, and built to make fact-checking feel easy.
          </Typography>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5}>
            {features.map((feature) => (
              <Card
                key={feature.title}
                elevation={0}
                sx={{ flex: 1, border: '1px solid #ece7f5', borderRadius: 4, bgcolor: '#ffffff' }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 3,
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: feature.color,
                      color: '#5f6f86',
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Container>
      </Box>

      <Container id="how-it-works" maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
          <Box sx={{ flex: 0.9 }}>
            <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.5 }}>
              How it works
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.6rem' }, mt: 1, mb: 2 }}>
              Three simple steps to clearer news
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>
              Fake news spreads fast when it triggers big emotions. TruthBloom gives you a small moment to pause and
              look for the signs before you hit share.
            </Typography>
            <Button variant="contained" startIcon={<AutoAwesomeIcon />} sx={{ boxShadow: 'none' }} onClick={() => document.getElementById('checker')?.scrollIntoView({ behavior: 'smooth' })}>
              Try the demo
            </Button>
          </Box>
          <Stack spacing={2} sx={{ flex: 1.1 }}>
            {steps.map((step, index) => (
              <Paper key={step.label} elevation={0} sx={{ p: 2.5, borderRadius: 4, border: '1px solid #ece7f5', bgcolor: '#fff' }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      minWidth: 34,
                      height: 34,
                      borderRadius: '10px',
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: index === 0 ? '#fde7eb' : index === 1 ? '#dce9f8' : '#e8f7ef',
                      color: '#5f6f86',
                      fontWeight: 700,
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700}>{step.label}</Typography>
                    <Typography variant="body2" color="text.secondary">{step.detail}</Typography>
                  </Box>
                </Stack>
              </Paper>
            ))}
          </Stack>
        </Stack>
      </Container>

      <Divider sx={{ borderColor: '#eee8f6' }} />
      <Box component="footer" sx={{ py: 4, bgcolor: '#fbf8ff' }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="space-between" alignItems={{ sm: 'center' }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <GppGoodIcon sx={{ color: '#8aa6d6' }} />
              <Typography fontWeight={700} color="text.primary">TruthBloom</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Built with React &amp; Material UI · Stay curious, share carefully.
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}

export default App;
