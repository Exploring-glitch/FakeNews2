import { Button, Stack } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import GoogleIcon from '@mui/icons-material/Google';
import { authSocialButtonSx } from './authStyles';

export default function SocialButtons({ onUnavailable }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25}>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<GoogleIcon />}
        onClick={() => onUnavailable?.('Google')}
        sx={authSocialButtonSx}
      >
        Google
      </Button>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<GitHubIcon />}
        onClick={() => onUnavailable?.('GitHub')}
        sx={authSocialButtonSx}
      >
        GitHub
      </Button>
    </Stack>
  );
}
