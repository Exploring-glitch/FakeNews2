import { Box, Button, IconButton, InputAdornment, MenuItem, Stack, TextField, Typography } from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import SearchIcon from '@mui/icons-material/Search';
import { CONTENT_TYPES, DATE_RANGES, RESULT_OPTIONS } from '../../data/verificationHistory';

const filterFieldSx = {
  '& .MuiOutlinedInput-root': {
    bgcolor: '#fbfaff',
    borderRadius: '14px',
    '& fieldset': { borderColor: '#eadff0' },
    '&:hover fieldset': { borderColor: '#d8c8e8' },
    '&.Mui-focused fieldset': { borderColor: '#9aa9ee', borderWidth: 2 },
  },
  '& .MuiInputLabel-root': { color: '#8a81a8' },
};

export default function HistoryFilters({
  search,
  onSearchChange,
  contentType,
  onContentTypeChange,
  result,
  onResultChange,
  dateRange,
  onDateRangeChange,
  onClear,
  hasFilters,
}) {
  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={0.5}
        sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', mb: 1.5 }}
      >
        <Typography sx={{ color: '#5f5a86', fontWeight: 800 }}>Search &amp; filter</Typography>
        <Typography variant="caption" color="text.secondary">
          Sample checks · this browser only
        </Typography>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'minmax(240px, 1.7fr) repeat(3, minmax(150px, 1fr)) auto',
          },
          gap: 1.5,
          alignItems: 'center',
        }}
      >
        <TextField
          label="Search history"
          placeholder="Search checks..."
          size="small"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          sx={{
            ...filterFieldSx,
            gridColumn: { xs: 'auto', sm: '1 / -1', lg: 'auto' },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#9a8fae', fontSize: 20 }} />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    aria-label="Clear search"
                    onClick={() => onSearchChange('')}
                    sx={{ color: '#8a81a8' }}
                  >
                    <CloseRoundedIcon fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ) : null,
            },
          }}
        />

        <TextField
          select
          label="Content type"
          size="small"
          value={contentType}
          onChange={(event) => onContentTypeChange(event.target.value)}
          sx={filterFieldSx}
        >
          <MenuItem value="all">All types</MenuItem>
          {CONTENT_TYPES.map((type) => (
            <MenuItem key={type} value={type}>{type}</MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Result"
          size="small"
          value={result}
          onChange={(event) => onResultChange(event.target.value)}
          sx={filterFieldSx}
        >
          <MenuItem value="all">All results</MenuItem>
          {RESULT_OPTIONS.map((option) => (
            <MenuItem key={option} value={option}>{option}</MenuItem>
          ))}
        </TextField>

        <TextField
          select
          label="Date"
          size="small"
          value={dateRange}
          onChange={(event) => onDateRangeChange(event.target.value)}
          sx={filterFieldSx}
        >
          {DATE_RANGES.map((option) => (
            <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
          ))}
        </TextField>

        <Button
          onClick={onClear}
          disabled={!hasFilters}
          startIcon={<FilterAltOffIcon />}
          variant="outlined"
          sx={{
            height: 40,
            borderRadius: 999,
            borderColor: '#eadff0',
            color: '#6f7fe0',
            fontWeight: 800,
            px: 2.5,
            '&:hover': { borderColor: '#d8c8e8', bgcolor: '#fbfaff' },
            '&.Mui-disabled': { borderColor: '#eadff0', color: '#b1a8c0' },
          }}
        >
          Clear filters
        </Button>
      </Box>
    </Box>
  );
}
