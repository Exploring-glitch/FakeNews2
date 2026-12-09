import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  ClickAwayListener,
  Collapse,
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
import CampaignIcon from '@mui/icons-material/Campaign';
import CloseIcon from '@mui/icons-material/Close';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import ImageIcon from '@mui/icons-material/Image';
import LinkIcon from '@mui/icons-material/Link';
import MenuIcon from '@mui/icons-material/Menu';
import MovieIcon from '@mui/icons-material/Movie';
import NewspaperOutlinedIcon from '@mui/icons-material/NewspaperOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import { useAuth } from './auth/useAuth';
import { navigate, ROUTES } from './router/hashRoute';

const newsItems = [
  '🌍 Current: Community groups launch local fact-check drives',
  '🗳️ Current: Election claims trend online — verify before sharing',
  '📱 Current: Viral video sparks debate over edited clips',
  '📰 Current: Readers choose trusted sources over flashy headlines',
];

const inputOptions = [
  { key: 'Text', label: 'Text', icon: <TextFieldsIcon fontSize="small" />, placeholder: 'Paste a news text or headline here...', color: '#e7ebff' },
  { key: 'Video', label: 'Video', icon: <MovieIcon fontSize="small" />, placeholder: 'Paste a video link or video title...', color: '#ffe7f1' },
  { key: 'Audio', label: 'Audio', icon: <AudiotrackIcon fontSize="small" />, placeholder: 'Paste an audio link or describe the audio clip...', color: '#fff7e2' },
  { key: 'Images/Screenshot', label: 'Images/Screenshot', icon: <ImageIcon fontSize="small" />, placeholder: 'Paste image/screenshot link or describe it...', color: '#e8fbf3' },
  { key: 'Link', label: 'Link', icon: <LinkIcon fontSize="small" />, placeholder: 'Paste a news link here...', color: '#eaf8ff' },
];

const checkTypes = [
  { title: 'Text Check', emoji: '📝', note: 'Paste the headline or article text. Watch for dramatic words and missing sources.' },
  { title: 'Video', emoji: '🎬', note: 'Share a video link or title. Look out for edits, cuts, and out-of-context clips.' },
  { title: 'Audio', emoji: '🎧', note: 'Add an audio link or describe the clip. Listen for cuts and unverifiable claims.' },
  { title: 'Links', emoji: '🔗', note: 'Paste the article URL. Check the publisher, the date, and whether other outlets report it.' },
  { title: 'Images / Screenshots', emoji: '🖼️', note: 'Add an image or screenshot. Reverse-search it to see where it first appeared.' },
];

const floatingPopups = [
  { text: 'Wait... is this real? 🤔', bg: '#ffe7f1', top: 30, left: -10, rotate: '-6deg' },
  { text: 'Check before you share! ✨', bg: '#e7ebff', top: 110, right: -20, rotate: '6deg' },
  { text: 'Source? Source? Source? 🔍', bg: '#e8fbf3', bottom: 10, left: 10, rotate: '4deg' },
];

function App() {
  const [lineProgress, setLineProgress] = useState(0);
  const timelineRef = useRef(null);
  const newsRef = useRef(null);
  const [selected, setSelected] = useState('Text');
  const [value, setValue] = useState('');
  const [openResult, setOpenResult] = useState(false);
  const [openTip, setOpenTip] = useState(false);
  const [openHistory, setOpenHistory] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const { user, logout } = useAuth();
  const profileInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || 'A';

  const openProfileOrLogin = () => {
    setNavOpen(false);
    if (user) setOpenProfile(true);
    else navigate(ROUTES.login);
  };

  const handleLogout = () => {
    logout();
    setOpenProfile(false);
    navigate(ROUTES.login);
  };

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
  const demoScore = value.trim() ? Math.min(95, 45 + (value.trim().length % 50)) : 0;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollToNews = () => newsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      {/* Navbar */}
      <ClickAwayListener onClickAway={() => setNavOpen(false)}>
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1200,
          bgcolor: 'rgba(255,250,252,0.92)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid #f1e3ec',
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              gap: 1,
              py: 1.2,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 900, color: '#6f7fe0' }}>
              KnowIT
            </Typography>

            {/* Desktop navigation */}
            <Box
              sx={{
                display: { xs: 'none', sm: 'flex' },
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 0.5,
                flexWrap: 'wrap',
                ml: 'auto',
              }}
            >
              <Button
                onClick={scrollToTop}
                sx={{ color: '#6f7fe0', fontWeight: 900, bgcolor: '#eef0ff', borderRadius: 999, px: 2 }}
              >
                Home
              </Button>
              <Button
                onClick={scrollToNews}
                sx={{ color: '#5f5a86', fontWeight: 600, borderRadius: 999, px: 2 }}
              >
                News
              </Button>
              <Button
                onClick={() => setOpenHistory(true)}
                sx={{ color: '#5f5a86', fontWeight: 600, borderRadius: 999, px: 2 }}
              >
                History
              </Button>
              <Button
                onClick={openProfileOrLogin}
                startIcon={
                  user ? (
                    <Avatar sx={{ width: 28, height: 28, bgcolor: '#ffd7e8', color: '#8a5a72', fontSize: 12, fontWeight: 700 }}>
                      {profileInitial}
                    </Avatar>
                  ) : (
                    <PersonOutlinedIcon />
                  )
                }
                sx={{ color: '#5f5a86', fontWeight: 600, borderRadius: 999, px: 1.5, ml: 0.5 }}
              >
                {user ? user.name.split(' ')[0] : 'Log in'}
              </Button>
            </Box>

            {/* Mobile navigation */}
            <Box sx={{ display: { xs: 'flex', sm: 'none' }, alignItems: 'center', gap: 0.5, ml: 'auto' }}>
              <IconButton
                onClick={() => setNavOpen((open) => !open)}
                aria-label={navOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={navOpen}
                sx={{
                  color: navOpen ? '#6f7fe0' : '#5f5a86',
                  bgcolor: navOpen ? '#eef0ff' : 'transparent',
                  '&:hover': { bgcolor: navOpen ? '#e4e8ff' : '#f4f0f8' },
                }}
              >
                {navOpen ? <CloseIcon /> : <MenuIcon />}
              </IconButton>
              <Avatar
                onClick={openProfileOrLogin}
                aria-label={user ? 'Open your profile' : 'Log in'}
                sx={{ width: 32, height: 32, bgcolor: '#ffd7e8', color: '#8a5a72', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
              >
                {user ? profileInitial : <PersonOutlinedIcon sx={{ fontSize: 19 }} />}
              </Avatar>
            </Box>
          </Box>
        </Container>

        {/* Mobile navigation menu */}
        <Collapse in={navOpen} timeout={220} unmountOnExit>
          <Box
            sx={{
              display: { xs: 'block', sm: 'none' },
              bgcolor: '#fff',
              borderBottom: '1px solid #f1e3ec',
              boxShadow: '0 18px 32px rgba(120, 100, 150, 0.14)',
            }}
          >
            <Container maxWidth="lg" sx={{ py: 1.5 }}>
              <Stack spacing={0.5}>
                <Button
                  fullWidth
                  onClick={() => {
                    scrollToTop();
                    setNavOpen(false);
                  }}
                  startIcon={<HomeOutlinedIcon />}
                  sx={{
                    justifyContent: 'flex-start',
                    px: 2,
                    py: 1.1,
                    borderRadius: 999,
                    fontWeight: 900,
                    color: '#6f7fe0',
                    bgcolor: '#eef0ff',
                    '&:hover': { bgcolor: '#e4e8ff' },
                  }}
                >
                  Home
                </Button>
                <Button
                  fullWidth
                  onClick={() => {
                    scrollToNews();
                    setNavOpen(false);
                  }}
                  startIcon={<NewspaperOutlinedIcon />}
                  sx={{
                    justifyContent: 'flex-start',
                    px: 2,
                    py: 1.1,
                    borderRadius: 999,
                    fontWeight: 600,
                    color: '#5f5a86',
                    '&:hover': { bgcolor: '#f8f5fb' },
                  }}
                >
                  News
                </Button>
                <Button
                  fullWidth
                  onClick={() => {
                    setOpenHistory(true);
                    setNavOpen(false);
                  }}
                  startIcon={<HistoryOutlinedIcon />}
                  sx={{
                    justifyContent: 'flex-start',
                    px: 2,
                    py: 1.1,
                    borderRadius: 999,
                    fontWeight: 600,
                    color: '#5f5a86',
                    '&:hover': { bgcolor: '#f8f5fb' },
                  }}
                >
                  History
                </Button>
                <Button
                  fullWidth
                  onClick={openProfileOrLogin}
                  startIcon={<PersonOutlinedIcon />}
                  sx={{
                    justifyContent: 'flex-start',
                    px: 2,
                    py: 1.1,
                    borderRadius: 999,
                    fontWeight: 600,
                    color: '#5f5a86',
                    '&:hover': { bgcolor: '#f8f5fb' },
                  }}
                >
                  {user ? 'Profile' : 'Log in'}
                </Button>
              </Stack>
            </Container>
          </Box>
        </Collapse>
      </Box>
      </ClickAwayListener>

      {/* Current news top strip */}
      <Box ref={newsRef} sx={{ bgcolor: '#fff0f7', borderBottom: '2px dashed #f3c9da', py: 1.2, scrollMarginTop: '76px' }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} sx={{ alignItems: { xs: 'center', md: 'center' } }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#ff7fa8', boxShadow: '0 0 0 4px #ffe3ec' }} />
              <Chip icon={<CampaignIcon />} label="Current News" sx={{ bgcolor: '#ffdeea', color: '#8a4f68', fontWeight: 700, width: 'fit-content' }} />
            </Stack>
            <Box
              sx={{
                display: 'flex',
                gap: 1,
                flexWrap: { xs: 'nowrap', md: 'wrap' },
                overflowX: { xs: 'auto', md: 'visible' },
                width: '100%',
                pb: { xs: 0.5, md: 0 },
                justifyContent: 'flex-start',
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': { display: 'none' },
              }}
            >
              {newsItems.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  variant="outlined"
                  sx={{ bgcolor: '#ffffffcc', borderColor: '#f2d7e4', color: 'text.secondary' }}
                />
              ))}
            </Box>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        {/* Hero */}
        <Box sx={{ position: 'relative', textAlign: 'center', mb: 5 }}>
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
                  px: 2,
                  py: 1,
                  borderRadius: 3,
                  border: '2px solid #ffffff',
                  boxShadow: '0 10px 25px rgba(120, 100, 150, 0.12)',
                  transform: `rotate(${p.rotate})`,
                  fontWeight: 700,
                  color: '#6a5f86',
                }}
              >
                {p.text}
              </Paper>
            ))}
          </Box>

          <Chip
            icon={<FactCheckIcon />}
            label="Fake news detection, made simple"
            sx={{ mb: 2, bgcolor: '#eaf8ff', color: '#5f7ea6', fontWeight: 700 }}
          />
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontSize: { xs: '2.6rem', sm: '3.4rem', md: '5rem' },
              lineHeight: 1,
              color: '#6f7fe0',
              textShadow: '3px 3px 0 #ffe1ec',
            }}
          >
            KnowIT
          </Typography>
          <Typography
            variant="h4"
            sx={{
              mt: 1.5,
              fontSize: { xs: '1.25rem', sm: '1.6rem', md: '2rem' },
              color: '#ff8fb6',
              fontWeight: 800,
            }}
          >
            Know Its Truth.
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 700, mx: 'auto', fontSize: '1.05rem', lineHeight: 1.8 }}>
            Got a suspicious story? Drop it here! KnowIT helps you pause, peek, and play detective before fake news
            fools you.
          </Typography>

          <Box sx={{ mt: 3, display: { xs: 'flex', md: 'none' }, justifyContent: 'center' }}>
            <Chip
              label="🔍 Pause. Check. Share smarter."
              sx={{ bgcolor: '#eef5ff', color: '#5f7ea6', fontWeight: 700 }}
            />
          </Box>
        </Box>

        {/* Input section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, sm: 2.5, md: 4 },
            borderRadius: { xs: '14px', sm: '28px' },
            border: '1px solid #f0e6f2',
            bgcolor: '#ffffff',
            boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
            maxWidth: 900,
            width: '100%',
            mx: 'auto',
            boxSizing: 'border-box',
            overflow: 'hidden',
          }}
        >
          <Stack spacing={2.5} sx={{ minWidth: 0 }}>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="h5"
                fontWeight={800}
                sx={{ color: '#5f5a86', mb: 0.5, fontSize: { xs: '1.3rem', sm: '1.5rem' }, wordBreak: 'break-word' }}
              >
                What do you want to check?
              </Typography>
              <Typography color="text.secondary" sx={{ wordBreak: 'break-word' }}>
                Pick an input type and add your content to get started.
              </Typography>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#726a93', mb: 1 }}>
                Input type
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', minWidth: 0 }}>
                {inputOptions.map((option) => (
                  <Button
                    key={option.key}
                    onClick={() => setSelected(option.key)}
                    startIcon={option.icon}
                    variant={selected === option.key ? 'contained' : 'outlined'}
                    sx={{
                      borderRadius: { xs: '10px', sm: 999 },
                      px: 2,
                      maxWidth: '100%',
                      borderColor: '#ecd9ea',
                      bgcolor: selected === option.key ? 'primary.main' : option.color,
                      color: selected === option.key ? '#fff' : '#6f6a8f',
                      boxShadow: 'none',
                      '&:hover': { bgcolor: selected === option.key ? 'primary.main' : option.color },
                    }}
                  >
                    {option.label}
                  </Button>
                ))}
              </Stack>
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#726a93', mb: 1 }}>
                {activeOption?.label} content
              </Typography>
              <TextField
                fullWidth
                multiline
                minRows={4}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={activeOption?.placeholder}
                sx={{
                  minWidth: 0,
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#fbfaff',
                    borderRadius: { xs: '10px', sm: '18px' },
                  },
                  '& .MuiInputBase-input': { minWidth: 0 },
                }}
              />
            </Box>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'center' } }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => setOpenResult(true)}
                sx={{
                  borderRadius: { xs: '10px', sm: 999 },
                  px: 3,
                  width: { xs: '100%', sm: 'auto' },
                  boxShadow: 'none',
                  background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
                }}
              >
                Check the Truth
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => setOpenTip(true)}
                sx={{ borderRadius: { xs: '10px', sm: 999 }, borderColor: '#ecd9ea', color: '#6f6a8f', width: { xs: '100%', sm: 'auto' } }}
              >
                Get a quick tip
              </Button>
            </Stack>
          </Stack>
        </Paper>

        {/* Check by type — vertical following line */}
        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" fontWeight={800} sx={{ color: '#5f5a86', mb: 0.5 }}>
            Check by type
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2.5 }}>
            Each kind of content needs a different look. Follow the line down.
          </Typography>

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
                bgcolor: '#b9a9e8',
                transition: 'height 0.15s linear',
              }}
            />

            <Stack spacing={{ xs: 1.5, sm: 2, lg: 3 }}>
              {checkTypes.map((item, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <Box key={item.title} sx={{ position: 'relative', minWidth: 0 }}>
                    {/* Dot */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: { xs: 22, sm: 24, lg: 26 },
                        left: { xs: 14, lg: '50%' },
                        transform: { lg: 'translateX(-50%)' },
                        width: { xs: 12, sm: 14 },
                        height: { xs: 12, sm: 14 },
                        borderRadius: '50%',
                        bgcolor: '#b9a9e8',
                        border: '3px solid #fffafc',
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
                          p: { xs: 1.75, sm: 2 },
                          borderRadius: { xs: '12px', sm: 3 },
                          bgcolor: '#fff',
                          border: '1px solid #f0e6f2',
                          boxShadow: '0 6px 18px rgba(180, 150, 200, 0.08)',
                          minWidth: 0,
                        }}
                      >
                        <Typography
                          variant="subtitle1"
                          fontWeight={800}
                          sx={{ color: '#5f5a86', fontSize: { xs: '1rem', sm: '1.05rem' } }}
                        >
                          {item.emoji} {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3, lineHeight: 1.7 }}>
                          {item.note}
                        </Typography>
                      </Paper>
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          </Box>
        </Box>

        {/* Extra section for scroll */}
        <Box
          sx={{
            mt: 5,
            maxWidth: 900,
            width: '100%',
            mx: 'auto',
            p: { xs: 3, md: 4 },
            borderRadius: { xs: '14px', sm: 3 },
            bgcolor: '#ffffff',
            border: '1px solid #ece7df',
            borderLeft: '4px solid #c9a96a',
            boxShadow: '0 8px 24px rgba(120, 100, 80, 0.06)',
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
                sx={{ color: '#a8894f', fontWeight: 700, letterSpacing: 1.5 }}
              >
                The golden rule
              </Typography>
              <Typography
                sx={{ color: '#3f3a33', fontWeight: 600, fontSize: { xs: '1rem', md: '1.15rem' }, lineHeight: 1.6, mt: 0.5 }}
              >
                If a story feels too shocking, too perfect, or too anger-making — pause. Check the source. Know its truth.
              </Typography>
            </Box>
            <Button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              endIcon={<ArrowUpwardIcon />}
              sx={{
                flexShrink: 0,
                width: { xs: '100%', sm: 'auto' },
                color: '#6a5f4f',
                border: '1px solid #ddd3c2',
                borderRadius: 2,
                px: 2.5,
                py: 1,
                '&:hover': { bgcolor: '#faf7f2', borderColor: '#c9a96a' },
              }}
            >
              Back to top
            </Button>
          </Stack>
        </Box>
      </Container>

      <Box component="footer" sx={{ py: 3, textAlign: 'center', color: 'text.secondary' }}>
        <Typography variant="body2">KnowIT © 2026 · Know Its Truth. · Stay smart, stay kind.</Typography>
      </Box>

      {/* Result popup */}
      <Dialog open={openResult} onClose={() => setOpenResult(false)} slotProps={{ paper: { sx: { borderRadius: { xs: '16px', sm: 5 }, p: 1, border: '2px solid #f3deea' } } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#6f7fe0' }}>
          KnowIT says... 🕵️
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <Alert severity="info" sx={{ borderRadius: 3, bgcolor: '#eef5ff' }}>
              This is a demo result. No real fact-checking happened (yet!).
            </Alert>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
              <strong>Input type:</strong> {selected}
              <br />
              <strong>Your input:</strong> {value.trim() ? value : 'Nothing entered yet — but that’s okay!'}
            </Typography>
            <Paper elevation={0} sx={{ p: 2, bgcolor: '#f6fffb', borderRadius: 3, border: '1px solid #d8efe4' }}>
              <Typography fontWeight={800} sx={{ color: '#5f9a84' }}>Truth Vibe Meter: {demoScore}%</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {demoScore === 0
                  ? 'Pop something in and KnowIT will give a playful demo score.'
                  : demoScore > 70
                    ? 'Looks calm and friendly! Still verify with a trusted source.'
                    : 'Hmm... feels a bit spicy. Better double-check this one!'}
              </Typography>
            </Paper>
            <Paper elevation={0} sx={{ p: 2, bgcolor: '#fff7fb', borderRadius: 3, border: '1px dashed #f0cddd' }}>
              <Typography fontWeight={700} sx={{ color: '#c06a8c' }}>Friendly reminder:</Typography>
              <Typography variant="body2" color="text.secondary">
                Always double-check with trusted sources before believing or sharing news.
              </Typography>
            </Paper>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenResult(false)} variant="contained" sx={{ borderRadius: 999, boxShadow: 'none' }}>
            Got it!
          </Button>
        </DialogActions>
      </Dialog>

      {/* Profile popup */}
      <Dialog open={openProfile} onClose={() => setOpenProfile(false)} slotProps={{ paper: { sx: { borderRadius: { xs: '16px', sm: 5 }, p: 1, border: '2px solid #ffd7e8' } } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#c06a8c' }}>Your profile</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Avatar sx={{ width: 56, height: 56, bgcolor: '#ffd7e8', color: '#8a5a72', fontSize: 22, fontWeight: 700 }}>
                {profileInitial}
              </Avatar>
              <Box>
                <Typography fontWeight={800} sx={{ color: '#5f5a86' }}>{user?.name || 'Truth-seeker'}</Typography>
                <Typography variant="body2" color="text.secondary">{user?.email || 'Not signed in yet'}</Typography>
              </Box>
            </Stack>
            <Alert severity="success" sx={{ borderRadius: 3, bgcolor: '#e8fbf3', color: '#4f8a76' }}>
              You’re signed in. This demo session stays in your browser.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleLogout} sx={{ color: '#c06a8c', fontWeight: 700 }}>
            Log out
          </Button>
          <Button onClick={() => setOpenProfile(false)} variant="contained" sx={{ borderRadius: 999, boxShadow: 'none' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* History popup */}
      <Dialog open={openHistory} onClose={() => setOpenHistory(false)} slotProps={{ paper: { sx: { borderRadius: { xs: '16px', sm: 5 }, p: 1, border: '2px solid #e7e1f5' } } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#6f7fe0' }}>History</DialogTitle>
        <DialogContent>
          <Stack spacing={1.5}>
            {[
              'Checked a text headline — looked suspicious',
              'Checked a link — needs a trusted source',
              'Checked an image/screenshot — verify origin',
            ].map((item) => (
              <Paper key={item} elevation={0} sx={{ p: 1.5, borderRadius: 3, bgcolor: '#f8f7ff', border: '1px solid #ece8f7' }}>
                <Typography variant="body2" color="text.secondary">{item}</Typography>
              </Paper>
            ))}
            <Typography variant="caption" color="text.secondary">Sample history for this demo.</Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenHistory(false)} sx={{ color: 'text.secondary' }}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Tip popup */}
      <Dialog open={openTip} onClose={() => setOpenTip(false)} slotProps={{ paper: { sx: { borderRadius: { xs: '16px', sm: 5 }, p: 1, border: '2px solid #e6ecd8' } } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#6b9b7a', display: 'flex', alignItems: 'center', gap: 1 }}>
          <TipsAndUpdatesIcon /> Quick Truth Tip
        </DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
            Look for the <strong>who, where, and when</strong>. If a post has no clear source, date, or evidence, it’s a red flag 🚩.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenTip(false)} startIcon={<CloseIcon />} sx={{ color: 'text.secondary' }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default App;
