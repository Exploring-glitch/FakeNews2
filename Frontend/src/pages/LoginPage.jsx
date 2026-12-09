import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AuthShell from '../components/auth/AuthShell';
import AuthTextField from '../components/auth/AuthTextField';
import PasswordField from '../components/auth/PasswordField';
import SocialButtons from '../components/auth/SocialButtons';
import ForgotPasswordDialog from '../components/auth/ForgotPasswordDialog';
import { authCardSx, authInlineLinkSx, authPrimaryButtonSx } from '../components/auth/authStyles';
import { hasErrors, validateLogin } from '../auth/validation';
import { useAuth } from '../auth/useAuth';
import { navigate, ROUTES } from '../router/hashRoute';

const demoAccount = { email: 'demo@knowit.app', password: 'truth123' };

export default function LoginPage() {
  const { login } = useAuth();
  const [values, setValues] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  const [openForgot, setOpenForgot] = useState(false);

  const updateField = (field) => (event) => {
    const value = field === 'remember' ? event.target.checked : event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateLogin(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    login({ email: values.email });
    navigate(ROUTES.home);
  };

  const fillDemo = () => {
    setValues((current) => ({ ...current, ...demoAccount }));
    setErrors({});
    setNotice('');
  };

  return (
    <AuthShell mode="login">
      <Paper elevation={0} sx={authCardSx}>
        <Chip
          icon={<AutoAwesomeIcon />}
          label="Log in"
          size="small"
          sx={{ bgcolor: '#eef0ff', color: '#6f7fe0', fontWeight: 800 }}
        />
        <Typography
          component="h2"
          sx={{ mt: 2, fontWeight: 900, fontSize: { xs: '1.8rem', sm: '2.05rem' }, color: '#514a75', lineHeight: 1.15 }}
        >
          Welcome back 👋
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
          Log in to keep your truth-checking streak alive.
        </Typography>

        {notice && (
          <Alert severity="info" onClose={() => setNotice('')} sx={{ mt: 2, borderRadius: 3, bgcolor: '#eef5ff' }}>
            {notice}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2.5 }}>
          <Stack spacing={1.75}>
            <AuthTextField
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              value={values.email}
              onChange={updateField('email')}
              error={Boolean(errors.email)}
              helperText={errors.email || ' '}
            />
            <PasswordField
              label="Password"
              name="password"
              autoComplete="current-password"
              value={values.password}
              onChange={updateField('password')}
              error={Boolean(errors.password)}
              helperText={errors.password || ' '}
            />

            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mt: -1 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={values.remember}
                    onChange={updateField('remember')}
                    size="small"
                    sx={{ color: '#b9aecb', '&.Mui-checked': { color: '#7b8fe6' } }}
                  />
                }
                label={<Typography component="span" variant="body2" sx={{ color: '#7a7394' }}>Keep me signed in</Typography>}
              />
              <Button
                type="button"
                onClick={() => setOpenForgot(true)}
                sx={{ ...authInlineLinkSx, minWidth: 0, p: 0.5, fontSize: '0.85rem' }}
              >
                Forgot password?
              </Button>
            </Stack>

            <Button type="submit" variant="contained" size="large" sx={authPrimaryButtonSx}>
              Log in to KnowIT
            </Button>
          </Stack>
        </Box>

        <Paper
          elevation={0}
          sx={{
            mt: 2.25,
            p: 1.75,
            borderRadius: '16px',
            bgcolor: '#fff7fb',
            border: '1px dashed #f0cddd',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 1,
          }}
        >
          <Box>
            <Typography variant="body2" sx={{ color: '#8a5a72', fontWeight: 800 }}>
              Just exploring?
            </Typography>
            <Typography variant="caption" sx={{ color: '#9a7b8b' }}>
              {demoAccount.email} · {demoAccount.password}
            </Typography>
          </Box>
          <Button
            type="button"
            size="small"
            onClick={fillDemo}
            sx={{ borderRadius: 999, color: '#c06a8c', bgcolor: '#ffe7f1', fontWeight: 800, flexShrink: 0 }}
          >
            Fill demo
          </Button>
        </Paper>

        <Divider sx={{ my: 2.5, color: '#b9aecb', fontSize: '0.8rem' }}>or continue with</Divider>

        <SocialButtons
          onUnavailable={(provider) =>
            setNotice(`${provider} sign-in is not wired up in this demo yet. Use the form above!`)
          }
        />

        <Typography variant="body2" sx={{ mt: 2.5, textAlign: 'center', color: '#7a7394' }}>
          New to KnowIT?{' '}
          <Box component="span" role="button" tabIndex={0} onClick={() => navigate(ROUTES.signup)} onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              navigate(ROUTES.signup);
            }
          }} sx={authInlineLinkSx}>
            Create a free account
          </Box>
        </Typography>
      </Paper>

      <ForgotPasswordDialog
        key={openForgot ? `forgot-${values.email}` : 'forgot-closed'}
        open={openForgot}
        onClose={() => setOpenForgot(false)}
        defaultEmail={values.email}
      />
    </AuthShell>
  );
}
