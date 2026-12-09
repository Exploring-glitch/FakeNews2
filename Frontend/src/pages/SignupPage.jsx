import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  FormHelperText,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import AuthShell from '../components/auth/AuthShell';
import AuthTextField from '../components/auth/AuthTextField';
import PasswordField from '../components/auth/PasswordField';
import PasswordStrength from '../components/auth/PasswordStrength';
import SocialButtons from '../components/auth/SocialButtons';
import TermsDialog from '../components/auth/TermsDialog';
import { authCardSx, authInlineLinkSx, authPrimaryButtonSx } from '../components/auth/authStyles';
import { hasErrors, validateSignup } from '../auth/validation';
import { useAuth } from '../auth/useAuth';
import { navigate, ROUTES } from '../router/hashRoute';

const initialValues = { name: '', email: '', password: '', confirm: '', terms: false };

export default function SignupPage() {
  const { signup } = useAuth();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  const [openTerms, setOpenTerms] = useState(false);

  const updateField = (field) => (event) => {
    const value = field === 'terms' ? event.target.checked : event.target.value;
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
    const nextErrors = validateSignup(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    signup({ name: values.name, email: values.email });
    navigate(ROUTES.home);
  };

  return (
    <AuthShell mode="signup">
      <Paper elevation={0} sx={authCardSx}>
        <Chip
          icon={<PersonAddAlt1Icon />}
          label="Create account"
          size="small"
          sx={{ bgcolor: '#ffe7f1', color: '#c06a8c', fontWeight: 800 }}
        />
        <Typography
          component="h2"
          sx={{ mt: 2, fontWeight: 900, fontSize: { xs: '1.8rem', sm: '2.05rem' }, color: '#514a75', lineHeight: 1.15 }}
        >
          Join the truth squad 🕵️
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1, lineHeight: 1.7 }}>
          A free account keeps your checks tidy and your news radar sharp.
        </Typography>

        {notice && (
          <Alert severity="info" onClose={() => setNotice('')} sx={{ mt: 2, borderRadius: 3, bgcolor: '#eef5ff' }}>
            {notice}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2.5 }}>
          <Stack spacing={1.5}>
            <AuthTextField
              label="Your name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={updateField('name')}
              error={Boolean(errors.name)}
              helperText={errors.name || ' '}
            />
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
            <Box>
              <PasswordField
                label="Password"
                name="password"
                autoComplete="new-password"
                value={values.password}
                onChange={updateField('password')}
                error={Boolean(errors.password)}
                helperText={errors.password || ' '}
              />
              <PasswordStrength value={values.password} />
            </Box>
            <PasswordField
              label="Confirm password"
              name="confirm"
              autoComplete="new-password"
              value={values.confirm}
              onChange={updateField('confirm')}
              error={Boolean(errors.confirm)}
              helperText={errors.confirm || ' '}
            />

            <Box sx={{ mt: 0.5 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={values.terms}
                    onChange={updateField('terms')}
                    size="small"
                    sx={{ color: '#b9aecb', '&.Mui-checked': { color: '#7b8fe6' } }}
                  />
                }
                label={
                  <Typography component="span" variant="body2" sx={{ color: '#7a7394' }}>
                    I agree to the{' '}
                    <Box
                      component="span"
                      role="button"
                      tabIndex={0}
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        setOpenTerms(true);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          setOpenTerms(true);
                        }
                      }}
                      sx={authInlineLinkSx}
                    >
                      friendly terms
                    </Box>
                  </Typography>
                }
              />
              {errors.terms && (
                <FormHelperText error sx={{ ml: 0.5, fontWeight: 600 }}>
                  {errors.terms}
                </FormHelperText>
              )}
            </Box>

            <Button type="submit" variant="contained" size="large" sx={{ ...authPrimaryButtonSx, mt: 0.5 }}>
              Create my account
            </Button>
          </Stack>
        </Box>

        <Divider sx={{ my: 2.5, color: '#b9aecb', fontSize: '0.8rem' }}>or sign up with</Divider>

        <SocialButtons
          onUnavailable={(provider) =>
            setNotice(`${provider} sign-up is not wired up in this demo yet. Use the form above!`)
          }
        />

        <Typography variant="body2" sx={{ mt: 2.5, textAlign: 'center', color: '#7a7394' }}>
          Already have an account?{' '}
          <Box
            component="span"
            role="button"
            tabIndex={0}
            onClick={() => navigate(ROUTES.login)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                navigate(ROUTES.login);
              }
            }}
            sx={authInlineLinkSx}
          >
            Log in instead
          </Box>
        </Typography>
      </Paper>

      <TermsDialog open={openTerms} onClose={() => setOpenTerms(false)} />
    </AuthShell>
  );
}
