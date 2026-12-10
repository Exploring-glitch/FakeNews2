import { Box, Chip, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SearchIcon from '@mui/icons-material/Search';
import { NEWS_CATEGORIES } from '../../data/newsData';
import { newsFieldSx } from './newsStyles';

export default function NewsFilters({ search, onSearchChange, category, onCategoryChange, resultCount }) {
  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={0.5}
        sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', mb: 1.5 }}
      >
        <Typography sx={{ color: '#5f5a86', fontWeight: 800 }}>Search &amp; filter stories</Typography>
        <Typography variant="caption" color="text.secondary">
          {resultCount} {resultCount === 1 ? 'story' : 'stories'} · curated locally in your browser
        </Typography>
      </Stack>

      <TextField
        fullWidth
        label="Search news"
        placeholder="Try a headline, keyword, category or source..."
        size="small"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        sx={newsFieldSx}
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
                  aria-label="Clear news search"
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

      <Box
        role="group"
        aria-label="News categories"
        sx={{
          display: 'flex',
          gap: 1,
          flexWrap: { xs: 'nowrap', md: 'wrap' },
          overflowX: { xs: 'auto', md: 'visible' },
          mt: 1.75,
          pb: { xs: 0.75, md: 0 },
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {NEWS_CATEGORIES.map((item) => {
          const active = item === category;
          return (
            <Chip
              key={item}
              label={item}
              clickable
              onClick={() => onCategoryChange(item)}
              aria-pressed={active}
              sx={{
                flexShrink: 0,
                fontWeight: 700,
                borderRadius: 999,
                bgcolor: active ? '#6f7fe0' : '#ffffff',
                color: active ? '#ffffff' : '#6f6a8f',
                border: `1px solid ${active ? '#6f7fe0' : '#eadff0'}`,
                boxShadow: active ? '0 8px 18px rgba(111, 127, 224, 0.28)' : 'none',
                '&:hover': { bgcolor: active ? '#6474d6' : '#f8f5fb' },
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
}
