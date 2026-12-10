import { Box, Button, Chip, Divider, Stack, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import { premiumPrimaryCtaSx } from './premiumStyles';
import './premiumAnimations.css';

const icons = {
  shield: <ShieldRoundedIcon />,
  premium: <WorkspacePremiumRoundedIcon />,
};

export default function PlanCard({ plan, onUpgrade }) {
  const isPremium = plan.id === 'premium';

  return (
    <Box
      className="premium-lift"
      sx={{
        position: 'relative',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: { xs: 2.25, sm: 2.75, md: 3 },
        borderRadius: { xs: '20px', sm: '24px' },
        border: isPremium ? `2px solid ${plan.border}` : '1px solid #e8f3ee',
        background: isPremium
          ? 'linear-gradient(160deg, #eef0ff 0%, #ffe7f1 58%, #ffffff 100%)'
          : '#ffffff',
        boxShadow: isPremium
          ? '0 22px 48px rgba(150, 130, 200, 0.2)'
          : '0 14px 32px rgba(150, 130, 180, 0.1)',
        overflow: 'hidden',
      }}
    >
      {isPremium ? (
        <Box
          aria-hidden="true"
          className="premium-pulse"
          sx={{
            position: 'absolute',
            top: -70,
            right: -60,
            width: 190,
            height: 190,
            borderRadius: '50%',
            bgcolor: '#ffffff',
            opacity: 0.45,
          }}
        />
      ) : null}

      <Stack direction="row" spacing={1.25} sx={{ position: 'relative', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              flexShrink: 0,
              borderRadius: '15px',
              display: 'grid',
              placeItems: 'center',
              bgcolor: isPremium ? '#ffffff' : plan.bgcolor,
              color: isPremium ? '#6f7fe0' : plan.accent,
              boxShadow: '0 6px 14px rgba(150, 130, 180, 0.12)',
            }}
          >
            {icons[plan.icon]}
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography component="h3" sx={{ color: '#4a4268', fontWeight: 900, fontSize: { xs: '1.2rem', sm: '1.35rem' }, lineHeight: 1.2 }}>
              {plan.name}
            </Typography>
            <Typography variant="caption" sx={{ color: '#7a7394', fontWeight: 700 }}>
              {isPremium ? 'Preview plan' : 'Your starting point'}
            </Typography>
          </Box>
        </Box>

        {plan.badge ? (
          <Chip
            label={plan.badge}
            size="small"
            sx={{ flexShrink: 0, bgcolor: '#ffffff', color: '#b84d72', fontWeight: 800, border: '1px solid #f3d9e7' }}
          />
        ) : null}
      </Stack>

      <Box sx={{ position: 'relative', mt: 2.5, minHeight: { xs: 64, sm: 72 } }}>
        <Typography
          sx={{
            color: isPremium ? '#6f7fe0' : '#4a4268',
            fontWeight: 900,
            fontSize: isPremium ? { xs: '1.45rem', sm: '1.7rem' } : { xs: '2rem', sm: '2.35rem' },
            lineHeight: 1.1,
            letterSpacing: isPremium ? '-0.01em' : 0,
          }}
        >
          {plan.price}
        </Typography>
        <Typography variant="body2" sx={{ mt: 0.5, color: '#7a7394', fontWeight: 700 }}>
          {plan.priceNote}
        </Typography>
      </Box>

      <Typography variant="body2" sx={{ position: 'relative', mt: 1.5, color: '#6f688c', lineHeight: 1.7 }}>
        {plan.description}
      </Typography>

      <Divider sx={{ my: 2.25, borderColor: isPremium ? 'rgba(255, 255, 255, 0.9)' : '#f1e8f5' }} />

      <Stack component="ul" spacing={1.05} sx={{ position: 'relative', m: 0, p: 0, listStyle: 'none', flex: 1 }}>
        {plan.features.map((feature) => {
          const comingSoon = feature.includes('Coming Soon');

          return (
            <Stack component="li" key={feature} direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
              {comingSoon ? (
                <ScheduleRoundedIcon sx={{ mt: '1px', fontSize: 19, color: '#a8894f', flexShrink: 0 }} />
              ) : (
                <CheckCircleRoundedIcon sx={{ mt: '1px', fontSize: 19, color: isPremium ? '#6f7fe0' : '#4f8a76', flexShrink: 0 }} />
              )}
              <Typography
                variant="body2"
                sx={{ color: comingSoon ? '#8a6f3f' : '#5f5a86', fontWeight: comingSoon ? 700 : 600, lineHeight: 1.55 }}
              >
                {feature}
              </Typography>
            </Stack>
          );
        })}
      </Stack>

      <Box sx={{ position: 'relative', mt: 3 }}>
        {isPremium ? (
          <Button fullWidth variant="contained" size="large" onClick={onUpgrade} sx={{ ...premiumPrimaryCtaSx, px: 2 }}>
            {plan.cta}
          </Button>
        ) : (
          <Button
            fullWidth
            variant="outlined"
            size="large"
            disabled
            startIcon={<CheckCircleRoundedIcon />}
            sx={{
              borderRadius: 999,
              px: 2,
              py: 1.1,
              fontWeight: 800,
              color: '#4f8a76',
              borderColor: '#c9eddd',
              bgcolor: '#e8fbf3',
              '&.Mui-disabled': { color: '#4f8a76', borderColor: '#c9eddd', bgcolor: '#e8fbf3', opacity: 1 },
            }}
          >
            {plan.cta}
          </Button>
        )}
        <Typography variant="caption" sx={{ display: 'block', mt: 1, textAlign: 'center', color: '#8a81a8', lineHeight: 1.5 }}>
          {isPremium ? 'Opens a preview dialog. No payment flow is connected.' : 'You are using the Free plan in this demo.'}
        </Typography>
      </Box>
    </Box>
  );
}
