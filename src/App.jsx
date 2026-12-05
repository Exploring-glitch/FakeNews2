import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import CampaignIcon from '@mui/icons-material/Campaign';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import LinkIcon from '@mui/icons-material/Link';
import MovieIcon from '@mui/icons-material/Movie';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';

const newsItems = [
  '🌍 Current: Community groups launch local fact-check drives',
  '🗳️ Current: Election claims trend online — verify before sharing',
  '📱 Current: Viral video sparks debate over edited clips',
  '📰 Current: Readers choose trusted sources over flashy headlines',
];

const inputOptions = [
  { key: 'Text', label: 'Text', icon: <TextFieldsIcon fontSize="small" />, placeholder: 'Paste a news text or headline here...', color: '#e7ebff' },
  { key: 'Vdo', label: 'Vdo', icon: <MovieIcon fontSize="small" />, placeholder: 'Paste a video link or video title...', color: '#ffe7f1' },
  { key: 'Audio', label: 'Audio', icon: <AudiotrackIcon fontSize="small" />, placeholder: 'Paste an audio link or describe the audio clip...', color: '#fff7e2' },
  { key: 'Images/ss', label: 'Images/ss', icon: <ImageIcon fontSize="small" />, placeholder: 'Paste image/screenshot link or describe it...', color: '#e8fbf3' },
  { key: 'Link', label: 'Link', icon: <LinkIcon fontSize="small" />, placeholder: 'Paste a news link here...', color: '#eaf8ff' },
];

const checkTypes = [
  { title: 'Text Check', emoji: '📝', note: 'Paste the headline or article text. Watch for dramatic words and missing sources.' },
  { title: 'Vdo', emoji: '🎬', note: 'Share a video link or title. Look out for edits, cuts, and out-of-context clips.' },
  { title: 'Audio', emoji: '🎧', note: 'Add an audio link or describe the clip. Listen for cuts and unverifiable claims.' },
  { title: 'Links', emoji: '🔗', note: 'Paste the article URL. Check the publisher, the date, and whether other outlets report it.' },
  { title: 'Images / ss', emoji: '🖼️', note: 'Add an image or screenshot. Reverse-search it to see where it first appeared.' },
];

const floatingPopups = [
  { text: 'Wait... is this real? 🤔', bg: '#ffe7f1', top: 30, left: -10, rotate: '-6deg' },
  { text: 'Check before you share! ✨', bg: '#e7ebff', top: 110, right: -20, rotate: '6deg' },
  { text: 'Source? Source? Source? 🔍', bg: '#e8fbf3', bottom: 10, left: 10, rotate: '4deg' },
  { text: 'Don’t fall for the bait! 🎣', bg: '#fff7e2', bottom: 40, right: 10, rotate: '-5deg' },
];

function App() {
  const [lineProgress, setLineProgress] = useState(0);
  const timelineRef = useRef(null);
  const [selected, setSelected] = useState('Text');
  const [value, setValue] = useState('');
  const [openResult, setOpenResult] = useState(false);
  const [openTip, setOpenTip] = useState(false);
  const [openHistory, setOpenHistory] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);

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

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      {/* Navbar */}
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
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
              width: '100%',
              gap: 1,
              py: 1.2,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 900, color: '#6f7fe0' }}>
              KnowIT
            </Typography>

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 0.5,
                flexWrap: 'wrap',
                ml: 'auto',
              }}
            >
              <Button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                sx={{ color: '#6f7fe0', fontWeight: 900, bgcolor: '#eef0ff', borderRadius: 999, px: 2 }}
              >
                Home
              </Button>
              <Button
                sx={{ color: '#5f5a86', fontWeight: 600, borderRadius: 999, px: 2, cursor: 'default' }}
              >
                News
              </Button>
              <Button
                sx={{ color: '#5f5a86', fontWeight: 600, borderRadius: 999, px: 2, cursor: 'default' }}
              >
                History
              </Button>
              <Button
                onClick={() => setOpenProfile(true)}
                startIcon={<Avatar sx={{ width: 28, height: 28, bgcolor: '#ffd7e8', color: '#8a5a72', fontSize: 12, fontWeight: 700 }}>A</Avatar>}
                sx={{ color: '#5f5a86', fontWeight: 600, borderRadius: 999, px: 1.5, ml: 0.5 }}
              >
                Profile
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Current news top strip */}
      <Box sx={{ bgcolor: '#fff0f7', borderBottom: '2px dashed #f3c9da', py: 1.2 }}>
        <Container maxWidth="lg">
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5} alignItems={{ md: 'center' }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#ff7fa8', boxShadow: '0 0 0 4px #ffe3ec' }} />
              <Chip icon={<CampaignIcon />} label="Current News" sx={{ bgcolor: '#ffdeea', color: '#8a4f68', fontWeight: 700, width: 'fit-content' }} />
            </Stack>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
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
            icon={<AutoAwesomeIcon />}
            label="Playful. Colourful. Truth-friendly."
            sx={{ mb: 2, bgcolor: '#eaf8ff', color: '#5f7ea6', fontWeight: 700 }}
          />
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontSize: { xs: '3rem', md: '5rem' },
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
              fontSize: { xs: '1.4rem', md: '2rem' },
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

          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 3, flexWrap: 'wrap' }}>
            {['🫧 Static demo', '🌈 Pastel vibes', '🕵️ Spot the fakes'].map((tag) => (
              <Chip key={tag} label={tag} sx={{ bgcolor: '#fff', border: '1px solid #f0e3f2' }} />
            ))}
          </Stack>

          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2, flexWrap: 'wrap', display: { xs: 'flex', md: 'none' } }}>
            {floatingPopups.map((p) => (
              <Chip key={p.text} label={p.text} sx={{ bgcolor: p.bg, fontWeight: 700, color: '#6a5f86' }} />
            ))}
          </Stack>
        </Box>

        {/* Current news cards */}
        <Box id="news" sx={{ mb: 4, scrollMarginTop: '90px' }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
            <Typography variant="h5" fontWeight={800} sx={{ color: '#5f5a86' }}>Current News Buzz</Typography>
            <Chip label="top picks" size="small" sx={{ bgcolor: '#fff0f6', color: '#b06b86' }} />
          </Stack>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            {[
              { title: 'Viral clip checked', desc: 'A trending video turns out to be old footage reused in a new context.', color: '#fff0f5' },
              { title: 'Headline hype alert', desc: 'A shocking claim spreads fast, but trusted reports tell a calmer story.', color: '#eef5ff' },
              { title: 'Screenshot mystery', desc: 'A viral screenshot has no source. Always verify before you believe.', color: '#effbf5' },
            ].map((n) => (
              <Paper key={n.title} elevation={0} sx={{ flex: 1, p: 2.2, borderRadius: 4, bgcolor: n.color, border: '1px solid #efe3ef' }}>
                <Typography fontWeight={800} sx={{ mb: 0.5, color: '#5f5a86' }}>{n.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{n.desc}</Typography>
              </Paper>
            ))}
          </Stack>
        </Box>

        {/* Input section */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: 6,
            border: '2px solid #f3e4ef',
            background: 'linear-gradient(180deg, #ffffff 0%, #fff8fb 100%)',
            boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
            maxWidth: 980,
            mx: 'auto',
          }}
        >
          <Typography variant="h5" fontWeight={800} sx={{ mb: 0.5, color: '#5f5a86' }}>
            What do you want to check?
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2.5 }}>
            Pick an input type and test the vibe. (Static demo for now)
          </Typography>

          <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap' }}>
            {inputOptions.map((option) => (
              <Button
                key={option.key}
                onClick={() => setSelected(option.key)}
                startIcon={option.icon}
                variant={selected === option.key ? 'contained' : 'outlined'}
                sx={{
                  borderRadius: 999,
                  px: 2,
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

          <Box
            sx={{
              p: 2,
              borderRadius: 4,
              bgcolor: '#f9f7ff',
              border: '1px dashed #dccfee',
              mb: 2,
            }}
          >
            <Typography variant="body2" sx={{ mb: 1, fontWeight: 700, color: '#726a93' }}>
              Selected: {activeOption?.label}
            </Typography>
            <TextField
              fullWidth
              multiline={selected === 'Text'}
              minRows={selected === 'Text' ? 4 : 1}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={activeOption?.placeholder}
              sx={{ '& .MuiOutlinedInput-root': { bgcolor: '#fff' } }}
            />
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => setOpenResult(true)}
              sx={{
                borderRadius: 999,
                px: 3,
                boxShadow: 'none',
                background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
              }}
            >
              Check the Truth
            </Button>
            <Button variant="outlined" size="large" onClick={() => setOpenTip(true)} sx={{ borderRadius: 999, borderColor: '#ecd9ea', color: '#6f6a8f' }}>
              Get a quick tip
            </Button>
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

          <Box ref={timelineRef} sx={{ position: 'relative', pl: 0 }}>
            {/* Base line */}
            <Box
              sx={{
                position: 'absolute',
                left: 19,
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
                left: 19,
                top: 8,
                width: 4,
                borderRadius: 999,
                height: lineProgress <= 0 ? 0 : `calc(${lineProgress}% - 16px)`,
                maxHeight: 'calc(100% - 16px)',
                bgcolor: '#b9a9e8',
                transition: 'height 0.15s linear',
              }}
            />

            <Stack spacing={2}>
              {checkTypes.map((item) => (
                <Stack key={item.title} direction="row" spacing={2} alignItems="flex-start">
                  <Box sx={{ width: 40, display: 'flex', justifyContent: 'center', pt: 2, zIndex: 1 }}>
                    <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: '#b9a9e8', border: '3px solid #fffafc' }} />
                  </Box>
                  <Paper
                    elevation={0}
                    sx={{
                      flex: 1,
                      p: 2,
                      borderRadius: 4,
                      bgcolor: '#fff',
                      border: '1px solid #f0e6f2',
                      boxShadow: '0 6px 18px rgba(180, 150, 200, 0.08)',
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={800} sx={{ color: '#5f5a86' }}>
                      {item.emoji} {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.3, lineHeight: 1.7 }}>
                      {item.note}
                    </Typography>
                  </Paper>
                </Stack>
              ))}
            </Stack>
          </Box>
        </Box>

        {/* Extra section for scroll */}
        <Box sx={{ mt: 5, p: { xs: 2.5, md: 4 }, borderRadius: 5, bgcolor: '#fff7ea', border: '2px dashed #f2dfbc' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={800} sx={{ color: '#7a6548' }}>
                The golden rule 🌟
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.8 }}>
                If a news feels too shocking, too perfect, or too angry-making... pause. Check the source. Know its truth.
              </Typography>
            </Box>
            <Button variant="contained" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={{ bgcolor: '#ffd89f', color: '#6a563d', boxShadow: 'none', py: 0.5, '&:hover': { bgcolor: '#ffcc84' } }}>
              Back to top
            </Button>
          </Stack>
        </Box>
      </Container>

      <Box component="footer" sx={{ py: 3, textAlign: 'center', color: 'text.secondary' }}>
        <Typography variant="body2">KnowIT © 2026 · Know Its Truth. · Stay smart, stay kind.</Typography>
      </Box>

      {/* Result popup */}
      <Dialog open={openResult} onClose={() => setOpenResult(false)} PaperProps={{ sx: { borderRadius: 5, p: 1, border: '2px solid #f3deea' } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#6f7fe0' }}>
          KnowIT says... 🕵️
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <Alert severity="info" sx={{ borderRadius: 3, bgcolor: '#eef5ff' }}>
              This is a static demo result. No real fact-checking happened (yet!).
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
      <Dialog open={openProfile} onClose={() => setOpenProfile(false)} PaperProps={{ sx: { borderRadius: 5, p: 1, border: '2px solid #ffd7e8' } }}>
        <DialogTitle sx={{ fontWeight: 800, color: '#c06a8c' }}>Sample Profile</DialogTitle>
        <DialogContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ width: 56, height: 56, bgcolor: '#ffd7e8', color: '#8a5a72', fontSize: 22, fontWeight: 700 }}>A</Avatar>
            <Box>
              <Typography fontWeight={800} sx={{ color: '#5f5a86' }}>Alex</Typography>
              <Typography variant="body2" color="text.secondary">Curious news reader · KnowIT demo user</Typography>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenProfile(false)} sx={{ color: 'text.secondary' }}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* History popup */}
      <Dialog open={openHistory} onClose={() => setOpenHistory(false)} PaperProps={{ sx: { borderRadius: 5, p: 1, border: '2px solid #e7e1f5' } }}>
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
            <Typography variant="caption" color="text.secondary">Sample history for this static demo.</Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenHistory(false)} sx={{ color: 'text.secondary' }}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Tip popup */}
      <Dialog open={openTip} onClose={() => setOpenTip(false)} PaperProps={{ sx: { borderRadius: 5, p: 1, border: '2px solid #e6ecd8' } }}>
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
