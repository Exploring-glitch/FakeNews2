import { Box, Stack, Typography } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import { scorePassword } from '../../auth/passwordStrength';

export default function PasswordStrength({ value }) {
  const { score, total, label, color, checks } = scorePassword(value);

  return (
    <Box sx={{ mt: 0.75 }}>
      <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
        {Array.from({ length: total }).map((_, index) => (
          <Box
            key={index}
            sx={{
              flex: 1,
              height: 6,
              borderRadius: 999,
              bgcolor: index < score ? color : '#efe9f4',
              transition: 'background-color 0.2s ease',
            }}
          />
        ))}
      </Stack>
      <Typography variant="caption" sx={{ color: '#7a7394', fontWeight: 700 }}>
        {label}
      </Typography>
      <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', columnGap: 1.5, rowGap: 0.4, mt: 0.5 }}>
        {checks.map((check) => (
          <Stack key={check.key} direction="row" spacing={0.4} sx={{ alignItems: 'center' }}>
            {check.met ? (
              <CheckCircleRoundedIcon sx={{ fontSize: 14, color: '#7fd6b5' }} />
            ) : (
              <RadioButtonUncheckedRoundedIcon sx={{ fontSize: 14, color: '#b9aecb' }} />
            )}
            <Typography
              variant="caption"
              sx={{ color: check.met ? '#4f8a76' : '#9a8fae', fontWeight: check.met ? 700 : 500 }}
            >
              {check.label}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
