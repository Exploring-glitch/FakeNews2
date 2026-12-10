import { useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  ClickAwayListener,
  Collapse,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import NewspaperOutlinedIcon from '@mui/icons-material/NewspaperOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import { useAuth } from '../../auth/useAuth';
import { navigate, ROUTES } from '../../router/hashRoute';

const desktopNavSx = (isActive) => ({
  color: isActive ? '#6f7fe0' : '#5f5a86',
  fontWeight: isActive ? 900 : 600,
  bgcolor: isActive ? '#eef0ff' : 'transparent',
  borderRadius: 999,
  px: 2,
  '&:hover': { bgcolor: isActive ? '#e4e8ff' : '#f4f0f8' },
});

const mobileNavSx = (isActive) => ({
  justifyContent: 'flex-start',
  px: 2,
  py: 1.1,
  borderRadius: 999,
  fontWeight: isActive ? 900 : 600,
  color: isActive ? '#6f7fe0' : '#5f5a86',
  bgcolor: isActive ? '#eef0ff' : 'transparent',
  '&:hover': { bgcolor: isActive ? '#e4e8ff' : '#f8f5fb' },
});

export default function SiteNavbar({ activePage = 'home', onHome, onNews, onHistory, onAbout, onPremium }) {
  const { user, logout } = useAuth();
  const [openProfile, setOpenProfile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const profileInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || 'A';

  const goHome = onHome || (() => navigate(ROUTES.home));
  const goNews = onNews || (() => navigate(ROUTES.news));
  const goHistory = onHistory || (() => navigate(ROUTES.history));
  const goAbout = onAbout || (() => navigate(ROUTES.about));
  const goPremium = onPremium || (() => navigate(ROUTES.premium));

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

  return (
    <>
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
                  '@media (min-width: 600px) and (max-width: 699px)': {
                    gap: 0.25,
                    '& .MuiButton-root': { px: 1, minWidth: 0 },
                    '& .MuiButton-startIcon': { mr: 0.5 },
                  },
                }}
              >
                <Button
                  onClick={goHome}
                  aria-current={activePage === 'home' ? 'page' : undefined}
                  sx={desktopNavSx(activePage === 'home')}
                >
                  Home
                </Button>
                <Button
                  onClick={goNews}
                  aria-current={activePage === 'news' ? 'page' : undefined}
                  sx={desktopNavSx(activePage === 'news')}
                >
                  News
                </Button>
                <Button
                  onClick={goHistory}
                  aria-current={activePage === 'history' ? 'page' : undefined}
                  sx={desktopNavSx(activePage === 'history')}
                >
                  History
                </Button>
                <Button
                  onClick={goAbout}
                  aria-current={activePage === 'about' ? 'page' : undefined}
                  sx={desktopNavSx(activePage === 'about')}
                >
                  About Us
                </Button>
                <Button
                  onClick={goPremium}
                  aria-current={activePage === 'premium' ? 'page' : undefined}
                  startIcon={<WorkspacePremiumRoundedIcon sx={{ fontSize: 18 }} />}
                  sx={{
                    ...desktopNavSx(activePage === 'premium'),
                    px: 1.6,
                    color: activePage === 'premium' ? '#6f7fe0' : '#a06286',
                    bgcolor: activePage === 'premium' ? '#eef0ff' : '#fff0f7',
                    border: '1px solid',
                    borderColor: activePage === 'premium' ? '#dce1fb' : '#f3d9e7',
                    '&:hover': { bgcolor: activePage === 'premium' ? '#e4e8ff' : '#ffe7f1' },
                  }}
                >
                  Go Premium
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
                      goHome();
                      setNavOpen(false);
                    }}
                    startIcon={<HomeOutlinedIcon />}
                    sx={mobileNavSx(activePage === 'home')}
                  >
                    Home
                  </Button>
                  <Button
                    fullWidth
                    onClick={() => {
                      goNews();
                      setNavOpen(false);
                    }}
                    startIcon={<NewspaperOutlinedIcon />}
                    sx={mobileNavSx(activePage === 'news')}
                  >
                    News
                  </Button>
                  <Button
                    fullWidth
                    onClick={() => {
                      goHistory();
                      setNavOpen(false);
                    }}
                    startIcon={<HistoryOutlinedIcon />}
                    sx={mobileNavSx(activePage === 'history')}
                  >
                    History
                  </Button>
                  <Button
                    fullWidth
                    onClick={() => {
                      goAbout();
                      setNavOpen(false);
                    }}
                    startIcon={<InfoOutlinedIcon />}
                    sx={mobileNavSx(activePage === 'about')}
                  >
                    About Us
                  </Button>
                  <Button
                    fullWidth
                    onClick={() => {
                      goPremium();
                      setNavOpen(false);
                    }}
                    startIcon={<WorkspacePremiumRoundedIcon />}
                    aria-current={activePage === 'premium' ? 'page' : undefined}
                    sx={{
                      ...mobileNavSx(activePage === 'premium'),
                      color: activePage === 'premium' ? '#6f7fe0' : '#a06286',
                      bgcolor: activePage === 'premium' ? '#eef0ff' : '#fff0f7',
                    }}
                  >
                    Go Premium
                  </Button>
                  <Button
                    fullWidth
                    onClick={openProfileOrLogin}
                    startIcon={<PersonOutlinedIcon />}
                    sx={mobileNavSx(false)}
                  >
                    {user ? 'Profile' : 'Log in'}
                  </Button>
                </Stack>
              </Container>
            </Box>
          </Collapse>
        </Box>
      </ClickAwayListener>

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
    </>
  );
}
