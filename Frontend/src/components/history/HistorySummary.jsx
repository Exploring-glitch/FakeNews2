import { Box, Paper, Typography } from '@mui/material';

export default function HistorySummary({ records }) {
  const counts = records.reduce(
    (acc, record) => {
      acc[record.result] = (acc[record.result] || 0) + 1;
      return acc;
    },
    {},
  );

  const summary = [
    {
      label: 'Total checks',
      value: records.length,
      bgcolor: '#fbfaff',
      borderColor: '#ece8f7',
      color: '#5f5a86',
    },
    {
      label: 'Genuine',
      value: counts.Genuine || 0,
      bgcolor: '#e8fbf3',
      borderColor: '#c9eddd',
      color: '#4f8a76',
    },
    {
      label: 'Fake',
      value: counts.Fake || 0,
      bgcolor: '#ffe3ec',
      borderColor: '#ffc9d9',
      color: '#b84d72',
    },
    {
      label: 'Needs verification',
      value: counts['Needs Verification'] || 0,
      bgcolor: '#fff7e2',
      borderColor: '#ffe4b5',
      color: '#a8894f',
    },
  ];

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
        gap: 1.5,
        mb: { xs: 2.5, md: 3 },
      }}
    >
      {summary.map((item) => (
        <Paper
          key={item.label}
          elevation={0}
          sx={{
            p: { xs: 1.75, sm: 2 },
            borderRadius: { xs: '14px', sm: '18px' },
            bgcolor: item.bgcolor,
            border: `1px solid ${item.borderColor}`,
            boxShadow: '0 6px 18px rgba(180, 150, 200, 0.08)',
          }}
        >
          <Typography variant="caption" sx={{ color: '#7a7394', fontWeight: 700 }}>
            {item.label}
          </Typography>
          <Typography sx={{ color: item.color, fontWeight: 900, fontSize: { xs: '1.6rem', sm: '2rem' }, lineHeight: 1.2 }}>
            {item.value}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
