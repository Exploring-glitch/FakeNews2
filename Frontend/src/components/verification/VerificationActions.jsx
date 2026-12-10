import { Button, Paper, Stack } from '@mui/material';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { goToFactCheck } from '../../router/factCheckNavigation';
import { navigate, ROUTES } from '../../router/hashRoute';

export default function VerificationActions() {
  return (
    <Paper
      component="nav"
      aria-label="Verification next steps"
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: { xs: '18px', sm: '24px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 12px 32px rgba(180, 150, 200, 0.08)',
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{ justifyContent: 'center', alignItems: 'stretch' }}
      >
        <Button
          onClick={goToFactCheck}
          variant="contained"
          size="large"
          startIcon={<FactCheckOutlinedIcon />}
          sx={{
            borderRadius: { xs: '12px', sm: 999 },
            px: 3,
            boxShadow: 'none',
            background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
            '&:hover': { background: 'linear-gradient(90deg, #6b80dd, #ff8bb6)' },
          }}
        >
          Check Another
        </Button>

        <Button
          onClick={() => navigate(ROUTES.history)}
          variant="outlined"
          size="large"
          startIcon={<HistoryOutlinedIcon />}
          sx={{
            borderRadius: { xs: '12px', sm: 999 },
            px: 3,
            borderColor: '#dce1fb',
            color: '#6f7fe0',
            bgcolor: '#fbfaff',
            '&:hover': { borderColor: '#b9c4f7', bgcolor: '#eef0ff' },
          }}
        >
          View History
        </Button>

        <Button
          onClick={() => navigate(ROUTES.home)}
          variant="outlined"
          size="large"
          startIcon={<HomeOutlinedIcon />}
          sx={{
            borderRadius: { xs: '12px', sm: 999 },
            px: 3,
            borderColor: '#ecd9ea',
            color: '#6f6a8f',
            '&:hover': { borderColor: '#d8c8e8', bgcolor: '#fbfaff' },
          }}
        >
          Back to Home
        </Button>
      </Stack>
    </Paper>
  );
}
