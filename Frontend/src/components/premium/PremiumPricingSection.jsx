import { useState } from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import PlanCard from './PlanCard';
import PremiumSectionHeading from './PremiumSectionHeading';
import { premiumDialog, premiumDisclaimer, premiumPlans } from '../../data/premiumContent';
import { premiumSectionPaperSx } from './premiumStyles';
import './premiumAnimations.css';

export default function PremiumPricingSection() {
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  return (
    <>
      <Paper
        id="premium-pricing"
        elevation={0}
        component="section"
        aria-labelledby="premium-pricing-heading"
        tabIndex={-1}
        sx={{ ...premiumSectionPaperSx, mt: { xs: 3, md: 4 }, scrollMarginTop: { xs: '84px', sm: '96px' } }}
      >
        <PremiumSectionHeading
          id="premium-pricing-heading"
          eyebrow="Plans"
          icon={<WorkspacePremiumRoundedIcon />}
          title="Simple Plans, Clear Value"
          description="The Free plan is available in this frontend demo. Premium is a preview of what is planned — pricing and subscriptions are not live yet."
        />

        <Box
          sx={{
            mt: { xs: 2.5, md: 3.5 },
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
            gap: { xs: 2, md: 2.5 },
            alignItems: 'stretch',
          }}
        >
          {premiumPlans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} onUpgrade={() => setUpgradeOpen(true)} />
          ))}
        </Box>

        <Stack direction="row" spacing={1} sx={{ mt: 2.5, alignItems: 'flex-start', justifyContent: 'center', maxWidth: 860, mx: 'auto' }}>
          <InfoOutlinedIcon sx={{ mt: '1px', fontSize: 19, color: '#8a81a8', flexShrink: 0 }} />
          <Typography variant="caption" sx={{ color: '#8a81a8', lineHeight: 1.6, textAlign: 'left' }}>
            {premiumDisclaimer}
          </Typography>
        </Stack>
      </Paper>

      <Dialog
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: { xs: '18px', sm: '24px' },
              p: 1,
              border: '2px solid #e8e2fb',
              background: 'linear-gradient(160deg, #ffffff 0%, #fffafc 50%, #ffeef6 100%)',
            },
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1.25, color: '#6f7fe0', fontWeight: 900, pr: 5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: '14px',
              display: 'grid',
              placeItems: 'center',
              bgcolor: '#eef0ff',
              color: '#6f7fe0',
            }}
          >
            <WorkspacePremiumRoundedIcon />
          </Box>
          {premiumDialog.title}
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ color: '#6f688c', lineHeight: 1.7 }}>{premiumDialog.body}</Typography>
          <Typography variant="caption" sx={{ display: 'block', mt: 1.5, color: '#8a81a8', lineHeight: 1.6 }}>
            This is a preview message only. No subscription is created and no payment is taken.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={() => setUpgradeOpen(false)}
            variant="contained"
            startIcon={<CloseRoundedIcon />}
            sx={{ borderRadius: 999, px: 2.5, fontWeight: 800, boxShadow: 'none' }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
