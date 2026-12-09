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
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';

const promises = [
  'Be kind when you fact-check. People, not headlines, come first.',
  'KnowIT is a demo. Always confirm important news with trusted sources.',
  'Your demo account lives in this browser — no data is sent to a server.',
];

export default function TermsDialog({ open, onClose }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { sx: { borderRadius: '22px', p: 1, border: '2px solid #e7e1f5' } } }}
    >
      <DialogTitle sx={{ fontWeight: 900, color: '#6f7fe0', display: 'flex', alignItems: 'center', gap: 1 }}>
        <HandshakeOutlinedIcon /> The friendly terms
      </DialogTitle>
      <DialogContent>
        <Stack spacing={1.5}>
          {promises.map((promise, index) => (
            <Box
              key={promise}
              sx={{
                p: 1.5,
                borderRadius: '14px',
                bgcolor: index === 1 ? '#fff7fb' : '#f8f7ff',
                border: `1px solid ${index === 1 ? '#f3d9e6' : '#ece8f7'}`,
              }}
            >
              <Typography variant="body2" sx={{ color: '#5f5a86', lineHeight: 1.65 }}>
                {promise}
              </Typography>
            </Box>
          ))}
          <Alert severity="info" sx={{ borderRadius: 3, bgcolor: '#eef5ff' }}>
            By continuing you agree to be curious, careful, and kind.
          </Alert>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} variant="contained" sx={{ borderRadius: 999, boxShadow: 'none' }}>
          Sounds good
        </Button>
      </DialogActions>
    </Dialog>
  );
}
