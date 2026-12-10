import { Link } from '@mui/material';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';

export default function NewsSourceLink({ article, prefix = 'Source', sx }) {
  return (
    <Link
      href={article.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      underline="hover"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.4,
        color: '#6f7fe0',
        fontWeight: 700,
        fontSize: '0.82rem',
        ...sx,
      }}
    >
      {prefix}: {article.source}
      <OpenInNewRoundedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
    </Link>
  );
}
