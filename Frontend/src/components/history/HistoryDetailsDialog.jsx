import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import ContentTypeChip from './ContentTypeChip';
import ResultBadge from './ResultBadge';
import { getResultStyle } from './resultStyles';
import { formatHistoryDate } from '../../data/verificationHistory';

function DetailItem({ label, value }) {
  return (
    <Box sx={{ p: 1.5, borderRadius: '14px', bgcolor: '#fbfaff', border: '1px solid #ece8f7', minWidth: 0 }}>
      <Typography variant="caption" sx={{ color: '#8a81a8', fontWeight: 700 }}>
        {label}
      </Typography>
      <Typography variant="body2" sx={{ color: '#5f5a86', fontWeight: 800, mt: 0.25, wordBreak: 'break-word' }}>
        {value}
      </Typography>
    </Box>
  );
}

export default function HistoryDetailsDialog({ record, open, onClose }) {
  const resultStyle = record ? getResultStyle(record.result) : getResultStyle('Needs Verification');

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      aria-labelledby="history-details-title"
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: '16px', sm: '22px' },
            border: '2px solid #e7e1f5',
            p: { xs: 0.5, sm: 1 },
          },
        },
      }}
    >
      <DialogTitle
        id="history-details-title"
        sx={{ pr: 7, position: 'relative', display: 'flex', alignItems: 'center', gap: 1, fontWeight: 900, color: '#6f7fe0' }}
      >
        <FactCheckIcon /> Check details
        <IconButton
          onClick={onClose}
          aria-label="Close check details"
          sx={{ position: 'absolute', right: 8, top: 8, color: '#8a81a8' }}
        >
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ borderColor: '#f4eef7' }}>
        {record && (
          <Stack spacing={2}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
              <ContentTypeChip contentType={record.contentType} />
              <ResultBadge result={record.result} />
            </Stack>

            <Box>
              <Typography variant="subtitle2" sx={{ color: '#726a93', fontWeight: 800, mb: 1 }}>
                Original content preview
              </Typography>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  borderRadius: '16px',
                  bgcolor: '#fbfaff',
                  border: '1px solid #ece8f7',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: '#5f5a86', lineHeight: 1.8, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
                >
                  {record.originalContent}
                </Typography>
              </Paper>
              {record.source && (
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                  Source: {record.source}
                </Typography>
              )}
            </Box>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))' },
                gap: 1.5,
              }}
            >
              <DetailItem label="Content type" value={record.contentType} />
              <DetailItem label="Verification result" value={record.result} />
              <DetailItem label="Date & time" value={formatHistoryDate(record.checkedAt)} />
              <DetailItem label="Sample source" value={record.source || 'KnowIT demo'} />
            </Box>

            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: '16px',
                bgcolor: resultStyle.bgcolor,
                border: `1px solid ${resultStyle.borderColor}`,
              }}
            >
              <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                <Typography sx={{ color: '#5f5a86', fontWeight: 800 }}>Confidence score</Typography>
                <Typography sx={{ color: resultStyle.color, fontWeight: 900, fontSize: '1.2rem' }}>
                  {record.confidence}%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={record.confidence}
                aria-label={`Confidence score ${record.confidence}%`}
                sx={{
                  mt: 1.25,
                  height: 8,
                  borderRadius: 999,
                  bgcolor: '#ffffffb3',
                  '& .MuiLinearProgress-bar': { bgcolor: resultStyle.color, borderRadius: 999 },
                }}
              />
              <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#7a7394' }}>
                Sample confidence for this frontend demo.
              </Typography>
            </Paper>
          </Stack>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            borderRadius: 999,
            px: 3,
            fontWeight: 800,
            boxShadow: 'none',
            background: 'linear-gradient(90deg, #7b8fe6, #ff9ec2)',
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
