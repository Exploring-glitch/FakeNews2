import {
  Box,
  Button,
  Divider,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import ContentTypeChip from './ContentTypeChip';
import ResultBadge from './ResultBadge';
import { getResultStyle } from './resultStyles';
import { formatHistoryDate } from '../../data/verificationHistory';

const headCellSx = {
  color: '#726a93',
  fontWeight: 800,
  fontSize: '0.78rem',
  letterSpacing: 0.4,
  textTransform: 'uppercase',
  borderBottom: '1px solid #f0e6f2',
  whiteSpace: 'nowrap',
};

function ConfidenceMeter({ value, result, compact = false }) {
  const style = getResultStyle(result);

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center', minWidth: compact ? 0 : 120 }}>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          width: compact ? 54 : 64,
          height: 6,
          borderRadius: 999,
          bgcolor: '#f1ecf7',
          '& .MuiLinearProgress-bar': { bgcolor: style.color, borderRadius: 999 },
        }}
      />
      <Typography sx={{ color: style.color, fontWeight: 900, fontSize: '0.85rem' }}>{value}%</Typography>
    </Stack>
  );
}

function ViewDetailsButton({ record, onViewDetails, fullWidth = false }) {
  return (
    <Button
      size="small"
      onClick={() => onViewDetails(record)}
      startIcon={<VisibilityOutlinedIcon />}
      aria-label={`View details for ${record.preview}`}
      sx={{
        width: fullWidth ? '100%' : 'auto',
        borderRadius: 999,
        color: '#6f7fe0',
        fontWeight: 800,
        whiteSpace: 'nowrap',
        px: 1.5,
        '&:hover': { bgcolor: '#eef0ff' },
      }}
    >
      View Details
    </Button>
  );
}

export default function HistoryTable({ records, onViewDetails }) {
  const theme = useTheme();
  const isCompact = useMediaQuery(theme.breakpoints.down('md'));

  if (isCompact) {
    return (
      <Stack divider={<Divider flexItem sx={{ borderColor: '#f4eef7' }} />}>
        {records.map((record) => (
          <Box key={record.id} sx={{ p: { xs: 2, sm: 2.5 } }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
              <ContentTypeChip contentType={record.contentType} />
              <ResultBadge result={record.result} />
            </Stack>

            <Typography sx={{ mt: 1.5, color: '#5f5a86', fontWeight: 700, lineHeight: 1.55 }}>
              {record.preview}
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1, sm: 2 }}
              sx={{ mt: 1.5, alignItems: { sm: 'center' }, justifyContent: 'space-between' }}
            >
              <Typography variant="body2" color="text.secondary">
                {formatHistoryDate(record.checkedAt)}
              </Typography>
              <ConfidenceMeter value={record.confidence} result={record.result} compact />
            </Stack>

            <Box sx={{ mt: 1.5 }}>
              <ViewDetailsButton record={record} onViewDetails={onViewDetails} fullWidth />
            </Box>
          </Box>
        ))}
      </Stack>
    );
  }

  return (
    <TableContainer sx={{ overflowX: 'auto' }}>
      <Table sx={{ minWidth: 900 }} aria-label="Verification history">
        <TableHead>
          <TableRow sx={{ bgcolor: '#fbfaff' }}>
            <TableCell sx={headCellSx}>Date &amp; time</TableCell>
            <TableCell sx={headCellSx}>Content type</TableCell>
            <TableCell sx={headCellSx}>Content preview</TableCell>
            <TableCell sx={headCellSx}>Result</TableCell>
            <TableCell sx={headCellSx}>Confidence score</TableCell>
            <TableCell sx={{ ...headCellSx, textAlign: 'right' }}>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {records.map((record) => (
            <TableRow
              key={record.id}
              hover
              sx={{
                '&:last-child td': { borderBottom: 0 },
                '&:hover': { bgcolor: '#fdfbff' },
              }}
            >
              <TableCell sx={{ borderBottomColor: '#f4eef7', whiteSpace: 'nowrap' }}>
                <Typography variant="body2" sx={{ color: '#5f5a86', fontWeight: 700 }}>
                  {formatHistoryDate(record.checkedAt)}
                </Typography>
              </TableCell>
              <TableCell sx={{ borderBottomColor: '#f4eef7', whiteSpace: 'nowrap' }}>
                <ContentTypeChip contentType={record.contentType} />
              </TableCell>
              <TableCell sx={{ borderBottomColor: '#f4eef7', maxWidth: 320 }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#5f5a86',
                    fontWeight: 600,
                    lineHeight: 1.5,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {record.preview}
                </Typography>
              </TableCell>
              <TableCell sx={{ borderBottomColor: '#f4eef7', whiteSpace: 'nowrap' }}>
                <ResultBadge result={record.result} />
              </TableCell>
              <TableCell sx={{ borderBottomColor: '#f4eef7', whiteSpace: 'nowrap' }}>
                <ConfidenceMeter value={record.confidence} result={record.result} />
              </TableCell>
              <TableCell sx={{ borderBottomColor: '#f4eef7', textAlign: 'right', whiteSpace: 'nowrap' }}>
                <ViewDetailsButton record={record} onViewDetails={onViewDetails} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
