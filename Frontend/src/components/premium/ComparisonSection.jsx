import { Box, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded';
import PremiumSectionHeading from './PremiumSectionHeading';
import { comparisonRows } from '../../data/premiumContent';
import { premiumSectionPaperSx } from './premiumStyles';
import './premiumAnimations.css';

const valueStyles = {
  Included: { bgcolor: '#e8fbf3', color: '#4f8a76' },
  Basic: { bgcolor: '#eaf8ff', color: '#4f7ea6' },
  Enhanced: { bgcolor: '#eef0ff', color: '#5f6bb0' },
  Standard: { bgcolor: '#eaf8ff', color: '#4f7ea6' },
  Extended: { bgcolor: '#eef0ff', color: '#5f6bb0' },
  'Not Available Yet': { bgcolor: '#f4f0f8', color: '#7a7394' },
  'Coming Soon': { bgcolor: '#fff7e2', color: '#a8894f' },
};

function ValueChip({ value }) {
  const style = valueStyles[value] || valueStyles['Not Available Yet'];

  return (
    <Chip
      label={value}
      size="small"
      sx={{
        ...style,
        display: 'inline-flex',
        maxWidth: '100%',
        height: 'auto',
        fontWeight: 800,
        border: '1px solid #ffffff',
        '& .MuiChip-label': {
          display: 'block',
          whiteSpace: 'normal',
          wordBreak: 'normal',
          overflowWrap: 'normal',
          textAlign: 'center',
          px: { xs: 0.5, sm: 1 },
          py: { xs: 0.4, sm: 0.3 },
          fontSize: { xs: '0.64rem', sm: '0.76rem' },
          lineHeight: 1.3,
        },
      }}
    />
  );
}

export default function ComparisonSection() {
  return (
    <Paper elevation={0} component="section" aria-labelledby="comparison-heading" sx={{ ...premiumSectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <PremiumSectionHeading
        id="comparison-heading"
        eyebrow="Side by side"
        icon={<CompareArrowsRoundedIcon />}
        title="Choose the Experience That Works for You"
        description="A clear look at what the Free plan includes today and what Premium is planned to add. Planned items are labelled honestly."
      />

      <TableContainer
        component={Box}
        sx={{
          mt: { xs: 2.5, md: 3.5 },
          border: '1px solid #f0e6f2',
          borderRadius: { xs: '16px', sm: '20px' },
          overflow: 'hidden',
          boxShadow: '0 10px 26px rgba(150, 130, 180, 0.08)',
        }}
      >
        <Table sx={{ tableLayout: 'fixed', width: '100%' }} aria-label="Free and Premium feature comparison">
          <TableHead>
            <TableRow sx={{ bgcolor: '#f8f5fb' }}>
              <TableCell
                component="th"
                scope="col"
                sx={{ width: { xs: '34%', sm: '46%' }, py: { xs: 1.35, sm: 1.6 }, px: { xs: 1, sm: 2 }, borderBottom: '1px solid #f0e6f2' }}
              >
                <Typography sx={{ color: '#4a4268', fontWeight: 900, fontSize: { xs: '0.82rem', sm: '0.95rem' } }}>
                  Features
                </Typography>
              </TableCell>
              <TableCell
                component="th"
                scope="col"
                align="center"
                sx={{ width: { xs: '33%', sm: '27%' }, py: { xs: 1.35, sm: 1.6 }, px: { xs: 0.75, sm: 1.5 }, bgcolor: '#f2fbf7', borderBottom: '1px solid #f0e6f2' }}
              >
                <Typography sx={{ color: '#4f8a76', fontWeight: 900, fontSize: { xs: '0.82rem', sm: '0.95rem' } }}>
                  Free
                </Typography>
                <Typography variant="caption" sx={{ display: { xs: 'none', sm: 'block' }, color: '#7a7394', fontWeight: 700 }}>
                  ₹0 forever
                </Typography>
              </TableCell>
              <TableCell
                component="th"
                scope="col"
                align="center"
                sx={{ width: { xs: '33%', sm: '27%' }, py: { xs: 1.35, sm: 1.6 }, px: { xs: 0.75, sm: 1.5 }, bgcolor: '#fff4f9', borderBottom: '1px solid #f0e6f2' }}
              >
                <Typography sx={{ color: '#6f7fe0', fontWeight: 900, fontSize: { xs: '0.82rem', sm: '0.95rem' } }}>
                  Premium
                </Typography>
                <Typography variant="caption" sx={{ display: { xs: 'none', sm: 'block' }, color: '#a06286', fontWeight: 700 }}>
                  Preview plan
                </Typography>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {comparisonRows.map((row, index) => (
              <TableRow
                key={row.feature}
                sx={{
                  bgcolor: index % 2 === 0 ? '#ffffff' : '#fffafc',
                  '&:last-of-type td, &:last-of-type th': { borderBottom: 0 },
                }}
              >
                <TableCell
                  component="th"
                  scope="row"
                  sx={{ py: { xs: 1.25, sm: 1.5 }, px: { xs: 1, sm: 2 }, borderBottom: '1px solid #f7eff7' }}
                >
                  <Typography sx={{ color: '#5f5a86', fontWeight: 800, fontSize: { xs: '0.76rem', sm: '0.9rem' }, lineHeight: 1.4 }}>
                    {row.feature}
                  </Typography>
                </TableCell>
                <TableCell align="center" sx={{ py: { xs: 1.25, sm: 1.5 }, px: { xs: 0.5, sm: 1.5 }, borderBottom: '1px solid #f7eff7' }}>
                  <ValueChip value={row.free} />
                </TableCell>
                <TableCell align="center" sx={{ py: { xs: 1.25, sm: 1.5 }, px: { xs: 0.5, sm: 1.5 }, borderBottom: '1px solid #f7eff7' }}>
                  <ValueChip value={row.premium} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="caption" sx={{ display: 'block', mt: 2, color: '#8a81a8', textAlign: 'center', lineHeight: 1.6 }}>
        “Not Available Yet” and “Coming Soon” are planned states. They are not operational in this build.
      </Typography>
    </Paper>
  );
}
