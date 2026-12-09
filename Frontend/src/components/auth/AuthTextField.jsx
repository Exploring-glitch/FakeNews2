import { TextField } from '@mui/material';
import { authFieldSx } from './authStyles';

export default function AuthTextField({ sx, ...props }) {
  return <TextField fullWidth variant="outlined" sx={{ ...authFieldSx, ...sx }} {...props} />;
}
