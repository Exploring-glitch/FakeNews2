import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material';
import MarkEmailReadOutlinedIcon from '@mui/icons-material/MarkEmailReadOutlined';
import AuthTextField from './AuthTextField';
import { validateResetEmail } from '../../auth/validation';

export default function ForgotPasswordDialog({ open, onClose, defaultEmail = '' }) {
  const [email, setEmail] = useState(defaultEmail);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setEmail(defaultEmail);
    setError('');
    setSent(false);
  }, [open, defaultEmail]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextError = validateResetEmail(email);
    setError(nextError);
    if (!nextError) setSent(true);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{ sx: { borderRadius: '22px', p: 1, border: '2px solid #f3deea' } }}
    >
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <DialogTitle sx={{ fontWeight: 900, color: '#6f7fe0' }}>Reset your password</DialogTitle>
        <DialogContent>
          {sent ? (
            <Stack spacing={2} sx={{ pt: 0.5 }}>
              <Stack direction="row" spacing={1.25} alignItems="center">
                <MarkEmailReadOutlinedIcon sx={{ color: '#7fd6b5', fontSize: 34 }} />
                <Typography sx={{ color: '#5f5a86', fontWeight: 700 }}>
                  Pretend reset link sent!
                </Typography>
              </Stack>
              <Alert severity="success" sx={{ borderRadius: 3, bgcolor: '#e8fbf3', color: '#4f8a76' }}>
                In a real app we would email <strong>{email}</strong>. This demo keeps your details on
                your device only.
              </Alert>
            </Stack>
          ) : (
            <Stack spacing={1}>
              <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Add the email you signed up with and we will pretend to send a reset link.
              </Typography>
              <AuthTextField
                autoFocus
                margin="normal"
                label="Email address"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError('');
                }}
                error={Boolean(error)}
                helperText={error || ' '}
              />
              <Alert severity="info" sx={{ borderRadius: 3, bgcolor: '#eef5ff' }}>
                Demo only — no email is actually sent.
              </Alert>
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          {sent ? (
            <Button onClick={onClose} variant="contained" sx={{ borderRadius: 999, boxShadow: 'none' }}>
              Back to login
            </Button>
          ) : (
            <>
              <Button onClick={onClose} sx={{ color: 'text.secondary' }}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" sx={{ borderRadius: 999, boxShadow: 'none' }}>
                Send reset link
              </Button>
            </>
          )}
        </DialogActions>
      </Box>
    </Dialog>
  );
}
