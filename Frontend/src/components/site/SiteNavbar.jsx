import { useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  ButtonBase,
  Chip,
  ClickAwayListener,
  Collapse,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuIcon from '@mui/icons-material/Menu';
import NewspaperOutlinedIcon from '@mui/icons-material/NewspaperOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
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
              <ButtonBase
                onClick={goHome}
                aria-label="KnowIT home"
                sx={{
                  borderRadius: 999,
                  px: 1,
                  py: 0.4,
                  ml: -1,
                  transition: 'background-color 0.2s ease',
                  '&:hover': { bgcolor: '#f5f2fc' },
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 900, color: '#6f7fe0', letterSpacing: '-0.01em' }}>
                  KnowIT
                </Typography>
              </ButtonBase>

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
                      <Avatar sx={{ width: 28, height: 28, bgcolor: '#ffd7e8', color: '#8a5a72', fontSize: 12, fontWeight: 800 }}>
                        {profileInitial}
                      </Avatar>
                    ) : (
                      <PersonOutlinedIcon />
                    )
                  }
                  sx={{
                    color: '#5f5a86',
                    fontWeight: 700,
                    borderRadius: 999,
                    px: 1.5,
                    ml: 0.5,
                    bgcolor: '#fbfaff',
                    border: '1px solid #f0e6f2',
                    '&:hover': { bgcolor: '#fff0f7', borderColor: '#f3d9e7' },
                  }}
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
                <IconButton
                  onClick={openProfileOrLogin}
                  aria-label={user ? 'Open your profile' : 'Log in'}
                  sx={{ p: 0.25 }}
                >
                  <Avatar
                    sx={{ width: 32, height: 32, bgcolor: '#ffd7e8', color: '#8a5a72', fontSize: 14, fontWeight: 800 }}
                  >
                    {user ? profileInitial : <PersonOutlinedIcon sx={{ fontSize: 19 }} />}
                  </Avatar>
                </IconButton>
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
      <Dialog
        open={openProfile}
        onClose={() => setOpenProfile(false)}
        maxWidth="xs"
        fullWidth
        aria-labelledby="profile-dialog-title"
        slotProps={{
          paper: {
            sx: {
              borderRadius: { xs: '18px', sm: '24px' },
              border: '1px solid #f0e6f2',
              boxShadow: '0 20px 50px rgba(120, 100, 150, 0.2)',
              overflow: 'hidden',
            },
          },
        }}
      >
        <DialogTitle
          id="profile-dialog-title"
          sx={{
            pr: 7,
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            fontWeight: 900,
            color: '#6f7fe0',
            background: 'linear-gradient(90deg, rgba(231, 235, 255, 0.45), rgba(255, 231, 241, 0.45))',
          }}
        >
          <Box
            sx={{
              width: 34,
              height: 34,
              borderRadius: '11px',
              bgcolor: '#ffffff',
              border: '1px solid #f0e6f2',
              display: 'grid',
              placeItems: 'center',
              color: '#c06a8c',
            }}
          >
            <PersonOutlinedIcon fontSize="small" aria-hidden="true" />
          </Box>
          Your Profile
          <IconButton
            onClick={() => setOpenProfile(false)}
            aria-label="Close profile dialog"
            sx={{ position: 'absolute', right: 10, top: 10, color: '#8a81a8' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ borderColor: '#f4eef7', p: { xs: 2.25, sm: 3 } }}>
          <Stack spacing={2}>
            <Box
              sx={{
                p: 2,
                borderRadius: '18px',
                bgcolor: '#fbfaff',
                border: '1px solid #ece8f7',
              }}
            >
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                <Avatar
                  sx={{
                    width: 58,
                    height: 58,
                    background: 'linear-gradient(135deg, #7b8fe6 0%, #ff9ec2 100%)',
                    color: '#ffffff',
                    fontSize: 22,
                    fontWeight: 900,
                    boxShadow: '0 8px 18px rgba(123, 143, 230, 0.28)',
                  }}
                >
                  {profileInitial}
                </Avatar>
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography fontWeight={900} sx={{ color: '#4a4268', fontSize: '1.05rem', wordBreak: 'break-word' }}>
                    {user?.name || 'Truth-seeker'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word', mt: 0.2 }}>
                    {user?.email || 'Not signed in yet'}
                  </Typography>
                  <Chip
                    icon={<VerifiedUserOutlinedIcon sx={{ fontSize: 15 }} />}
                    label="Signed in · Demo account"
                    size="small"
                    sx={{
                      mt: 1,
                      bgcolor: '#e8fbf3',
                      color: '#3f7d68',
                      border: '1px solid #c9eddd',
                      fontWeight: 700,
                      '& .MuiChip-icon': { color: '#4f8a76' },
                    }}
                  />
                </Box>
              </Stack>
            </Box>

            <Stack direction="row" spacing={1}>
              <Button
                fullWidth
                variant="outlined"
                size="small"
                startIcon={<HistoryOutlinedIcon />}
                onClick={() => {
                  setOpenProfile(false);
                  goHistory();
                }}
                sx={{
                  borderRadius: 999,
                  borderColor: '#dce1fb',
                  color: '#6f7fe0',
                  fontWeight: 800,
                  '&:hover': { bgcolor: '#eef0ff', borderColor: '#b9c4f7' },
                }}
              >
                History
              </Button>
              <Button
                fullWidth
                variant="outlined"
                size="small"
                startIcon={<WorkspacePremiumRoundedIcon />}
                onClick={() => {
                  setOpenProfile(false);
                  goPremium();
                }}
                sx={{
                  borderRadius: 999,
                  borderColor: '#f3d9e7',
                  color: '#a06286',
                  bgcolor: '#fff8fb',
                  fontWeight: 800,
                  '&:hover': { bgcolor: '#ffe7f1', borderColor: '#e8bdd3' },
                }}
              >
                Go Premium
              </Button>
            </Stack>

            <Divider sx={{ borderColor: '#f4eef7' }} />

            <Alert
              severity="info"
              sx={{
                borderRadius: '14px',
                bgcolor: '#eef5ff',
                border: '1px solid #d5e4ff',
                color: '#4f648f',
                '& .MuiAlert-icon': { color: '#6f7fe0' },
              }}
            >
              Your demo session is stored locally in this browser. Nothing is sent to a server.
            </Alert>
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: { xs: 2.25, sm: 3 }, py: 2, justifyContent: 'space-between', gap: 1 }}>
          <Button
            onClick={handleLogout}
            startIcon={<LogoutRoundedIcon />}
            sx={{
              borderRadius: 999,
              px: 2,
              color: '#b84d72',
              fontWeight: 800,
              '&:hover': { bgcolor: '#ffe7f1' },
            }}
          >
            Log out
          </Button>
          <Button
            onClick={() => setOpenProfile(false)}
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
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
