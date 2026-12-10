import { Chip } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import { getResultStyle } from './resultStyles';

const icons = {
  Fake: ErrorOutlineRoundedIcon,
  Genuine: CheckCircleRoundedIcon,
  'Needs Verification': HelpOutlineRoundedIcon,
};

export default function ResultBadge({ result, size = 'small' }) {
  const style = getResultStyle(result);
  const Icon = icons[result] || HelpOutlineRoundedIcon;

  return (
    <Chip
      icon={<Icon />}
      label={style.label}
      size={size}
      sx={{
        bgcolor: style.bgcolor,
        color: style.color,
        border: `1px solid ${style.borderColor}`,
        fontWeight: 800,
        '& .MuiChip-icon': { color: style.color },
      }}
    />
  );
}
