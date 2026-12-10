import { Chip } from '@mui/material';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import ImageIcon from '@mui/icons-material/Image';
import LinkIcon from '@mui/icons-material/Link';
import MovieIcon from '@mui/icons-material/Movie';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import { getContentTypeStyle } from './contentTypeStyles';

const icons = {
  Text: TextFieldsIcon,
  URL: LinkIcon,
  Image: ImageIcon,
  Video: MovieIcon,
  Audio: AudiotrackIcon,
};

export default function ContentTypeChip({ contentType, size = 'small' }) {
  const style = getContentTypeStyle(contentType);
  const Icon = icons[contentType] || TextFieldsIcon;

  return (
    <Chip
      icon={<Icon />}
      label={contentType}
      size={size}
      sx={{
        bgcolor: style.bgcolor,
        color: style.color,
        fontWeight: 800,
        '& .MuiChip-icon': { color: style.color },
      }}
    />
  );
}
