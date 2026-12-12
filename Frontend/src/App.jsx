import { useEffect, useRef, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import CloseIcon from '@mui/icons-material/Close';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import ImageIcon from '@mui/icons-material/Image';
import LinkIcon from '@mui/icons-material/Link';
import MovieIcon from '@mui/icons-material/Movie';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import HomeNewsTicker from './components/home/HomeNewsTicker';
import SiteFooter from './components/site/SiteFooter';
import SiteNavbar from './components/site/SiteNavbar';
import { getHomepageNews } from './data/newsData';
import { navigate, ROUTES } from './router/hashRoute';
import { buildSubmissionResult, saveVerificationResult } from './router/verificationResultStore';

const homepageNews = getHomepageNews();

const inputOptions = [
  { key: 'Text', label: 'Text', icon: <TextFieldsIcon fontSize="small" />, placeholder: 'Paste a news text or headline here...', color: '#e7ebff', hoverColor: '#cdd6ff', accentColor: '#5f6fb8', borderColor: '#d4dcff' },
  { key: 'Video', label: 'Video', icon: <MovieIcon fontSize="small" />, placeholder: 'Paste a video link or video title...', color: '#ffe7f1', hoverColor: '#ffc9de', accentColor: '#b84d72', borderColor: '#ffd0e2' },
  { key: 'Audio', label: 'Audio', icon: <AudiotrackIcon fontSize="small" />, placeholder: 'Paste an audio link or describe the audio clip...', color: '#fff7e2', hoverColor: '#ffeab0', accentColor: '#a8894f', borderColor: '#ffe4b5' },
  { key: 'Images/Screenshot', label: 'Images/Screenshot', icon: <ImageIcon fontSize="small" />, placeholder: 'Paste image/screenshot link or describe it...', color: '#e8fbf3', hoverColor: '#c6f0e0', accentColor: '#4f8a76', borderColor: '#c9eddd' },
  { key: 'Link', label: 'Link', icon: <LinkIcon fontSize="small" />, placeholder: 'Paste a news link here...', color: '#eaf8ff', hoverColor: '#c7ebfb', accentColor: '#5f7ea6', borderColor: '#cbe9f8' },
];

const checkTypes = [
  {
    title: 'Text Check',
    icon: <TextFieldsIcon fontSize="small" />,
    iconBg: '#e7ebff',
    iconColor: '#5f6fb8',
    iconBorder: '#d4dcff',
    note: 'Paste the headline or article text. Watch for dramatic words and missing sources.',
  },
  {
    title: 'Video',
    icon: <MovieIcon fontSize="small" />,
    iconBg: '#ffe7f1',
    iconColor: '#c06a8c',
    iconBorder: '#ffd0e2',
    note: 'Share a video link or title. Look out for edits, cuts, and out-of-context clips.',
  },
  {
    title: 'Audio',
    icon: <AudiotrackIcon fontSize="small" />,
    iconBg: '#fff7e2',
    iconColor: '#a8894f',
    iconBorder: '#ffe4b5',
    note: 'Add an audio link or describe the clip. Listen for cuts and unverifiable claims.',
  },
  {
    title: 'Links',
    icon: <LinkIcon fontSize="small" />,
    iconBg: '#eaf8ff',
    iconColor: '#5f7ea6',
    iconBorder: '#cbe9f8',
    note: 'Paste the article URL. Check the publisher, the date, and whether other outlets report it.',
  },
  {
    title: 'Images / Screenshots',
    icon: <ImageIcon fontSize="small" />,
    iconBg: '#e8fbf3',
    iconColor: '#4f8a76',
    iconBorder: '#c9eddd',
    note: 'Add an image or screenshot. Reverse-search it to see where it first appeared.',
  },
];

const floatingPopups = [
  { text: 'Wait... is this real? 🤔', bg: '#ffe7f1', top: 18, left: 8, rotate: '-5deg' },
  { text: 'Check before you share! ✨', bg: '#e7ebff', top: 88, right: 8, rotate: '5deg' },
  { text: 'Source? Source? Source? 🔍', bg: '#e8fbf3', bottom: 4, left: 24, rotate: '3deg' },
];

function App() {
  const [lineProgress, setLineProgress] = useState(0);
  const timelineRef = useRef(null);
  const [selected, setSelected] = useState('Text');
  const [value, setValue] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [openTip, setOpenTip] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height || 1;
      const passed = Math.min(Math.max(window.innerHeight * 0.45 - rect.top, 0), total);
      setLineProgress(Math.round((passed / total) * 100));
    };
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeOption = inputOptions.find((o) => o.key === selected);

  const handleCheckTruth = () => {
    if (!value.trim()) {
      setSubmitError('Please enter text, a link, or details to verify before continuing.');
      return;
    }
    setSubmitError('');
    saveVerificationResult(
      buildSubmissionResult({
        inputType: selected,
        content: value,
      }),
    );
    navigate(ROUTES.verificationResult);
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 8% 6%, rgba(231, 235, 255, 0.9) 0%, rgba(231, 235, 255, 0) 38%), radial-gradient(circle at 92% 10%, rgba(255, 231, 241, 0.85) 0%, rgba(255, 231, 241, 0) 36%), radial-gradient(circle at 50% 100%, rgba(232, 251, 243, 0.65) 0%, rgba(232, 251, 243, 0) 42%)',
        }}
      />

      <SiteNavbar
        activePage="home"
        onHome={scrollToTop}
        onNews={() => navigate(ROUTES.news)}
        onHistory={() => navigate(ROUTES.history)}
      />

      <HomeNewsTicker articles={homepageNews} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: { xs: 3.5, sm: 5, md: 6 } }}>
        {/* Hero */}
        <Box sx={{ position: 'relative', textAlign: 'center', mb: { xs: 3.5, md: 4.5 }, px: { md: 10 } }}>
          {/* Decorative popup elements around hero */}
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            {floatingPopups.map((p) => (
              <Paper
                key={p.text}
                elevation={0}
                sx={{
                  position: 'absolute',
                  top: p.top,
                  left: p.left,
                  right: p.right,
                  bottom: p.bottom,
                  bgcolor: p.bg,
                  px: 1.75,
                  py: 0.9,
                  borderRadius: '14px',
                  border: '2px solid #ffffff',
                  boxShadow: '0 10px 24px rgba(120, 100, 150, 0.12)',
                  transform: `rotate(${p.rotate})`,
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  color: '#5f5a86',
                }}
              >
                {p.text}
              </Paper>
            ))}
          </Box>

          <Chip
            icon={<FactCheckIcon />}
            label="Fake news detection, made simple"
            sx={{
              mb: 1.75,
              bgcolor: '#eaf8ff',
              color: '#5f7ea6',
              border: '1px solid #d5ecfa',
              fontWeight: 700,
            }}
          />
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem' },
              lineHeight: 1.05,
              color: '#6f7fe0',
              textShadow: '3px 3px 0 #ffe1ec',
            }}
          >
            KnowIT
          </Typography>
          <Typography
            variant="h4"
            component="p"
            sx={{
              mt: 1,
              fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.85rem' },
              color: '#ff8fb6',
              fontWeight: 800,
            }}
          >
            Know Its Truth.
          </Typography>
          <Typography
            sx={{
              mt: 1.5,
              maxWidth: 640,
              mx: 'auto',
              color: '#6b6388',
              fontSize: { xs: '0.98rem', sm: '1.06rem' },
              lineHeight: 1.75,
            }}
          >
            Got a suspicious story? Drop it here! KnowIT helps you pause, peek, and play detective before fake news
            fools you.
          </Typography>

          <Box sx={{ mt: 2, display: { xs: 'flex', md: 'none' }, justifyContent: 'center' }}>
            <Chip
              label="🔍 Pause. Check. Share smarter."
              sx={{
                bgcolor: '#eef5ff',
                color: '#5f7ea6',
                border: '1px solid #d5e4ff',
                fontWeight: 700,
              }}
            />
          </Box>
        </Box>

        {/* Input section */}
        <Paper
          id="fact-check"
          data-fact-check
          tabIndex={-1}
          aria-label="KnowIT fact check tool"
          elevation={0}
          sx={{
            position: 'relative',
            p: { xs: 2.25, sm: 3, md: 4 },
            borderRadius: { xs: '18px', sm: '24px', md: '28px' },
            border: '1px solid #f0e6f2',
            bgcolor: '#ffffff',
            boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
            maxWidth: 900,
            width: '100%',
            mx: 'auto',
            boxSizing: 'border-box',
            overflow: 'hidden',
            scrollMarginTop: { xs: '84px', sm: '96px' },
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 5,
              background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
            }}
          />

          <Stack spacing={2.5} sx={{ minWidth: 0, pt: 0.5 }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h5"
                component="h2"
                fontWeight={900}
                sx={{ color: '#5f5a86', mb: 0.5, fontSize: { xs: '1.3rem', sm: '1.5rem' }, wordBreak: 'break-word' }}
              >
                What do you want to check?
              </Typography>
              <Typography color="text.secondary" sx={{ wordBreak: 'break-word', lineHeight: 1.6 }}>
                Pick an input type and add your content to get started.
              </Typography>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#726a93', mb: 1.1 }}>
                Input type
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', minWidth: 0 }}>
                {inputOptions.map((option) => {
                  const isSelected = selected === option.key;
                  return (
                    <Button
                      key={option.key}
                      onClick={() => {
                        setSelected(option.key);
                        if (submitError) setSubmitError('');
                      }}
                      aria-pressed={isSelected}
                      startIcon={option.icon}
                      variant="outlined"
                      sx={{
                        minHeight: 40,
                        borderRadius: 999,
                        px: { xs: 1.6, sm: 2 },
                        py: 0.75,
                        maxWidth: '100%',
                        fontWeight: isSelected ? 800 : 700,
                        borderColor: isSelected ? option.accentColor : option.borderColor,
                        bgcolor: isSelected ? option.hoverColor : option.color,
                        color: option.accentColor,
                        boxShadow: isSelected ? '0 6px 16px rgba(123, 143, 230, 0.28)' : 'none',
                        transition: 'transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease',
                        '&:hover': {
                          bgcolor: option.hoverColor,
                          borderColor: isSelected ? option.accentColor : option.borderColor,
                          boxShadow: isSelected ? '0 8px 18px rgba(123, 143, 230, 0.32)' : '0 4px 12px rgba(180, 150, 200, 0.12)',
                        },
                        '&.Mui-focusVisible': {
                          bgcolor: option.hoverColor,
                          borderColor: isSelected ? option.accentColor : option.borderColor,
                        },
                      }}
                    >
                      {option.label}
                    </Button>
                  );
                })}
              </Stack>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#726a93', mb: 1 }}>
                {activeOption?.label} content
              </Typography>
              <TextField
                fullWidth
                multiline
                minRows={4}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (submitError) setSubmitError('');
                }}
                error={Boolean(submitError)}
                helperText={submitError || undefined}
                placeholder={activeOption?.placeholder}
                sx={{
                  minWidth: 0,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fbfaff',
                    borderRadius: { xs: '14px', sm: '18px' },
                    '& fieldset': { borderColor: '#eadff0' },
                    '&:hover fieldset': { borderColor: '#d8c8e8' },
                    '&.Mui-focused fieldset': { borderColor: '#7b8fe6', borderWidth: 2 },
                  },
                  '& .MuiInputBase-input': { minWidth: 0, lineHeight: 1.65 },
                }}
              />
            </Box>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'center' } }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<FactCheckIcon />}
                onClick={handleCheckTruth}
                sx={{
                  borderRadius: 999,
                  px: 3.25,
                  py: 1.15,
                  width: { xs: '100%', sm: 'auto' },
                  fontWeight: 800,
                  boxShadow: '0 12px 24px rgba(123, 143, 230, 0.28)',
                  background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
                  '&:hover': {
                    background: 'linear-gradient(90deg, #6f7fe0, #ff8fb6)',
                    boxShadow: '0 14px 28px rgba(123, 143, 230, 0.34)',
                  },
                }}
              >
                Check the Truth
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<TipsAndUpdatesIcon />}
                onClick={() => setOpenTip(true)}
                sx={{
                  borderRadius: 999,
                  px: 2.75,
                  py: 1.15,
                  borderColor: '#d9cdea',
                  color: '#6f7fe0',
                  bgcolor: '#ffffff',
                  fontWeight: 800,
                  width: { xs: '100%', sm: 'auto' },
                  '&:hover': { borderColor: '#b9a9e8', bgcolor: '#f8f5fb' },
                }}
              >
                Get a quick tip
              </Button>
            </Stack>
          </Stack>
        </Paper>

        {/* Check by type — vertical following line */}
        <Box component="section" aria-labelledby="check-by-type-heading" sx={{ mt: { xs: 5, md: 6 } }}>
          <Box sx={{ mb: 3, textAlign: { xs: 'left', lg: 'center' } }}>
            <Typography
              id="check-by-type-heading"
              variant="h5"
              component="h2"
              fontWeight={900}
              sx={{ color: '#5f5a86', mb: 0.5, fontSize: { xs: '1.35rem', sm: '1.6rem' } }}
            >
              Check by type
            </Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
              Each kind of content needs a different look. Follow the line down.
            </Typography>
          </Box>

          <Box ref={timelineRef} sx={{ position: 'relative' }}>
            {/* Base line — centered on large screens, left on mobile/tablet */}
            <Box
              sx={{
                position: 'absolute',
                left: { xs: 19, lg: '50%' },
                transform: { lg: 'translateX(-50%)' },
                top: 8,
                bottom: 8,
                width: 4,
                borderRadius: 999,
                bgcolor: '#efe7f7',
              }}
            />
            {/* Following fill */}
            <Box
              sx={{
                position: 'absolute',
                left: { xs: 19, lg: '50%' },
                transform: { lg: 'translateX(-50%)' },
                top: 8,
                width: 4,
                borderRadius: 999,
                height: lineProgress <= 0 ? 0 : `calc(${lineProgress}% - 16px)`,
                maxHeight: 'calc(100% - 16px)',
                background: 'linear-gradient(180deg, #8fa0eb 0%, #c9a7e8 100%)',
                transition: 'height 0.15s linear',
              }}
            />

            <Stack spacing={{ xs: 1.75, sm: 2.25, lg: 3 }}>
              {checkTypes.map((item, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <Box key={item.title} sx={{ position: 'relative', minWidth: 0 }}>
                    {/* Dot */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: { xs: 24, sm: 26, lg: 28 },
                        left: { xs: 14, lg: '50%' },
                        transform: { lg: 'translateX(-50%)' },
                        width: { xs: 13, sm: 15 },
                        height: { xs: 13, sm: 15 },
                        borderRadius: '50%',
                        bgcolor: '#9e8fe6',
                        border: '3px solid #fffafc',
                        boxShadow: '0 0 0 4px rgba(185, 169, 232, 0.28)',
                        zIndex: 2,
                      }}
                    />
                    {/* Connector line from dot to card */}
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        top: { xs: 30, sm: 32, lg: 34 },
                        left: {
                          xs: 26,
                          lg: isLeft ? 'calc(50% - 32px)' : '50%',
                        },
                        width: { xs: '14px', sm: '22px', lg: '32px' },
                        height: 2,
                        bgcolor: '#e3d9f5',
                        zIndex: 1,
                      }}
                    />

                    <Box
                      sx={{
                        pl: { xs: 5, sm: 6, lg: 0 },
                        display: { lg: 'flex' },
                        justifyContent: { lg: isLeft ? 'flex-start' : 'flex-end' },
                        minWidth: 0,
                      }}
                    >
                      <Paper
                        elevation={0}
                        sx={{
                          width: { xs: '100%', lg: 'calc(50% - 32px)' },
                          p: { xs: 2, sm: 2.5 },
                          borderRadius: { xs: '16px', sm: '20px' },
                          bgcolor: '#ffffff',
                          border: '1px solid #f0e6f2',
                          boxShadow: '0 10px 26px rgba(180, 150, 200, 0.09)',
                          minWidth: 0,
                          transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                          '&:hover': {
                            borderColor: '#dfd2f0',
                            boxShadow: '0 14px 32px rgba(180, 150, 200, 0.14)',
                          },
                        }}
                      >
                        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: '12px',
                              bgcolor: item.iconBg,
                              color: item.iconColor,
                              border: `1px solid ${item.iconBorder}`,
                              display: 'grid',
                              placeItems: 'center',
                              flexShrink: 0,
                            }}
                          >
                            {item.icon}
                          </Box>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              variant="subtitle1"
                              fontWeight={900}
                              sx={{ color: '#5f5a86', fontSize: { xs: '1rem', sm: '1.08rem' }, lineHeight: 1.25 }}
                            >
                              {item.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.7 }}>
                              {item.note}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          </Box>
        </Box>

        {/* Golden rule section */}
        <Paper
          elevation={0}
          sx={{
            mt: { xs: 5, md: 6 },
            maxWidth: 900,
            width: '100%',
            mx: 'auto',
            p: { xs: 2.5, sm: 3, md: 4 },
            borderRadius: { xs: '18px', sm: '24px' },
            bgcolor: '#fffbf2',
            border: '1px solid #ffe4b5',
            borderLeft: '5px solid #e5a34d',
            boxShadow: '0 10px 28px rgba(180, 150, 200, 0.08)',
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2.5}
            sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between' }}
          >
            <Box>
              <Typography
                variant="overline"
                sx={{ color: '#9c6b2e', fontWeight: 900, letterSpacing: 1.5 }}
              >
                The golden rule
              </Typography>
              <Typography
                sx={{ color: '#4a4268', fontWeight: 700, fontSize: { xs: '1rem', md: '1.12rem' }, lineHeight: 1.65, mt: 0.4 }}
              >
                If a story feels too shocking, too perfect, or too anger-making — pause. Check the source. Know its truth.
              </Typography>
            </Box>
            <Button
              onClick={scrollToTop}
              variant="outlined"
              endIcon={<ArrowUpwardIcon />}
              sx={{
                flexShrink: 0,
                width: { xs: '100%', sm: 'auto' },
                color: '#8a6f3f',
                borderColor: '#f0d6a7',
                bgcolor: '#ffffff',
                borderRadius: 999,
                px: 2.5,
                py: 1,
                fontWeight: 800,
                '&:hover': { bgcolor: '#fff7e2', borderColor: '#e5a34d' },
              }}
            >
              Back to top
            </Button>
          </Stack>
        </Paper>
      </Container>

      <SiteFooter />

      {/* Tip popup */}
      <Dialog
        open={openTip}
        onClose={() => setOpenTip(false)}
        maxWidth="xs"
        fullWidth
        aria-labelledby="quick-tip-title"
        slotProps={{
          paper: {
            sx: {
              borderRadius: { xs: '18px', sm: '24px' },
              border: '1px solid #e6ecd8',
              boxShadow: '0 20px 50px rgba(120, 100, 150, 0.2)',
            },
          },
        }}
      >
        <DialogTitle
          id="quick-tip-title"
          sx={{
            pr: 7,
            position: 'relative',
            fontWeight: 900,
            color: '#4f8a76',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            bgcolor: '#f6fffb',
          }}
        >
          <TipsAndUpdatesIcon /> Quick Truth Tip
          <IconButton
            onClick={() => setOpenTip(false)}
            aria-label="Close quick tip"
            sx={{ position: 'absolute', right: 10, top: 10, color: '#7a7394' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: '#eef5ef', py: 2.5 }}>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
            Look for the <strong>who, where, and when</strong>. If a post has no clear source, date, or evidence, it’s a red flag 🚩.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            onClick={() => setOpenTip(false)}
            variant="contained"
            sx={{
              borderRadius: 999,
              px: 3,
              fontWeight: 800,
              boxShadow: 'none',
              background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
              '&:hover': { background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)' },
            }}
          >
            Got it!
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
