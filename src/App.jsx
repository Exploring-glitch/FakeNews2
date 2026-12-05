import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import ShieldIcon from '@mui/icons-material/Shield';
import InsightsIcon from '@mui/icons-material/Insights';

const features = [
  {
    title: 'Clear Headlines',
    description: 'Present stories with a clean, readable layout built with Material UI.',
    icon: <NewspaperIcon color="primary" />,
  },
  {
    title: 'Trust Signals',
    description: 'Highlight source and context sections to help readers evaluate content.',
    icon: <ShieldIcon color="primary" />,
  },
  {
    title: 'Insights',
    description: 'Make room for analytics and summaries as the product grows.',
    icon: <InsightsIcon color="primary" />,
  },
];

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            FakeNews2
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 8 }}>
        <Stack spacing={4}>
          <Box>
            <Typography variant="overline" color="primary">
              React + Material UI
            </Typography>
            <Typography variant="h3" component="h1" gutterBottom>
              A clean starter for your next app
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640 }}>
              This project is set up with React and Material UI so you can start building
              interfaces quickly with a consistent design system.
            </Typography>
            <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
              <Button variant="contained" size="large">
                Get Started
              </Button>
              <Button variant="outlined" size="large">
                Learn More
              </Button>
            </Stack>
          </Box>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            {features.map((feature) => (
              <Card key={feature.title} variant="outlined" sx={{ flex: 1 }}>
                <CardContent>
                  <Box sx={{ mb: 1 }}>{feature.icon}</Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default App;
