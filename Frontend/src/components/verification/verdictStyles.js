import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';

export const verdictStyles = {
  Verified: {
    label: 'Verified',
    tagline: 'Confirmed',
    bgcolor: '#e8fbf3',
    accentBg: '#d5f6e8',
    color: '#3f7d68',
    borderColor: '#b7e7d3',
    barColor: '#5ec49f',
    icon: CheckCircleRoundedIcon,
  },
  False: {
    label: 'False',
    tagline: 'Disputed',
    bgcolor: '#ffe3ec',
    accentBg: '#ffd4e2',
    color: '#b84d72',
    borderColor: '#ffc2d6',
    barColor: '#e06b92',
    icon: CancelRoundedIcon,
  },
  Misleading: {
    label: 'Misleading',
    tagline: 'Out of context',
    bgcolor: '#fff4e0',
    accentBg: '#ffe8c2',
    color: '#9c6b2e',
    borderColor: '#ffd99e',
    barColor: '#e5a34d',
    icon: WarningAmberRoundedIcon,
  },
  Unverified: {
    label: 'Unverified',
    tagline: 'Needs confirmation',
    bgcolor: '#eef2ff',
    accentBg: '#e1e7ff',
    color: '#5a68b0',
    borderColor: '#cfd8ff',
    barColor: '#7b8fe6',
    icon: HelpOutlineRoundedIcon,
  },
};

export function getVerdictStyle(verdict) {
  return verdictStyles[verdict] || verdictStyles.Unverified;
}
