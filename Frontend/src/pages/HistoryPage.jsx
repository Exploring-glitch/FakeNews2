import { useMemo, useState } from 'react';
import { Box, Chip, Container, Divider, Pagination, Paper, Stack, Typography } from '@mui/material';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import SiteFooter from '../components/site/SiteFooter';
import SiteNavbar from '../components/site/SiteNavbar';
import HistoryDetailsDialog from '../components/history/HistoryDetailsDialog';
import HistoryEmptyState from '../components/history/HistoryEmptyState';
import HistoryFilters from '../components/history/HistoryFilters';
import HistorySummary from '../components/history/HistorySummary';
import HistoryTable from '../components/history/HistoryTable';
import { historyRecords, isWithinDateRange } from '../data/verificationHistory';
import { navigate, ROUTES } from '../router/hashRoute';

const ROWS_PER_PAGE = 5;

export default function HistoryPage() {
  const [search, setSearch] = useState('');
  const [contentType, setContentType] = useState('all');
  const [result, setResult] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [page, setPage] = useState(0);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const hasFilters = Boolean(search.trim()) || contentType !== 'all' || result !== 'all' || dateRange !== 'all';

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    return historyRecords.filter((record) => {
      const searchableText = [
        record.preview,
        record.originalContent,
        record.contentType,
        record.result,
        record.source,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchesSearch = !query || searchableText.includes(query);
      const matchesContentType = contentType === 'all' || record.contentType === contentType;
      const matchesResult = result === 'all' || record.result === result;
      const matchesDate = isWithinDateRange(record.checkedAt, dateRange);

      return matchesSearch && matchesContentType && matchesResult && matchesDate;
    });
  }, [contentType, dateRange, result, search]);

  const pageCount = Math.max(1, Math.ceil(filteredRecords.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, pageCount - 1);
  const visibleRecords = filteredRecords.slice(safePage * ROWS_PER_PAGE, (safePage + 1) * ROWS_PER_PAGE);

  const firstVisible = filteredRecords.length ? safePage * ROWS_PER_PAGE + 1 : 0;
  const lastVisible = Math.min((safePage + 1) * ROWS_PER_PAGE, filteredRecords.length);

  const updateSearch = (value) => {
    setSearch(value);
    setPage(0);
  };

  const updateContentType = (value) => {
    setContentType(value);
    setPage(0);
  };

  const updateResult = (value) => {
    setResult(value);
    setPage(0);
  };

  const updateDateRange = (value) => {
    setDateRange(value);
    setPage(0);
  };

  const clearFilters = () => {
    setSearch('');
    setContentType('all');
    setResult('all');
    setDateRange('all');
    setPage(0);
  };

  const goHome = () => navigate(ROUTES.home);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      <SiteNavbar activePage="history" onHome={goHome} onNews={() => navigate(ROUTES.news)} />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 8% 6%, rgba(231, 235, 255, 0.9) 0%, rgba(231, 235, 255, 0) 38%), radial-gradient(circle at 92% 10%, rgba(255, 231, 241, 0.85) 0%, rgba(255, 231, 241, 0) 36%), radial-gradient(circle at 50% 100%, rgba(232, 251, 243, 0.65) 0%, rgba(232, 251, 243, 0) 42%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', py: { xs: 4, sm: 5, md: 6 } }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
          <Chip
            icon={<FactCheckIcon />}
            label="Your truth trail"
            sx={{ mb: 2, bgcolor: '#eaf8ff', color: '#5f7ea6', fontWeight: 700 }}
          />
          <Typography
            component="h1"
            variant="h2"
            sx={{
              fontSize: { xs: '2.1rem', sm: '2.7rem', md: '3.4rem' },
              lineHeight: 1.1,
              color: '#6f7fe0',
              textShadow: '2px 2px 0 #ffe1ec',
            }}
          >
            Your Verification History
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ mt: 1.5, maxWidth: 560, mx: 'auto', fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.7 }}
          >
            Review your past checks and stay informed.
          </Typography>
        </Box>

        <HistorySummary records={historyRecords} />

        <Paper
          elevation={0}
          sx={{
            borderRadius: { xs: '18px', sm: '24px', md: '28px' },
            border: '1px solid #f0e6f2',
            bgcolor: '#ffffff',
            boxShadow: '0 16px 40px rgba(180, 150, 200, 0.12)',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ p: { xs: 2, sm: 2.5 } }}>
            <HistoryFilters
              search={search}
              onSearchChange={updateSearch}
              contentType={contentType}
              onContentTypeChange={updateContentType}
              result={result}
              onResultChange={updateResult}
              dateRange={dateRange}
              onDateRangeChange={updateDateRange}
              onClear={clearFilters}
              hasFilters={hasFilters}
            />
          </Box>

          <Divider sx={{ borderColor: '#f0e6f2' }} />

          {filteredRecords.length === 0 ? (
            <HistoryEmptyState onClear={clearFilters} />
          ) : (
            <>
              <HistoryTable records={visibleRecords} onViewDetails={setSelectedRecord} />
              <Divider sx={{ borderColor: '#f0e6f2' }} />
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                sx={{ p: { xs: 2, sm: 2.5 }, alignItems: 'center', justifyContent: 'space-between' }}
              >
                <Typography variant="body2" color="text.secondary">
                  Showing {firstVisible}–{lastVisible} of {filteredRecords.length} checks
                </Typography>
                <Pagination
                  count={pageCount}
                  page={safePage + 1}
                  onChange={(event, value) => setPage(value - 1)}
                  color="primary"
                  shape="rounded"
                  size="small"
                  showFirstButton
                  showLastButton
                  aria-label="Verification history pages"
                />
              </Stack>
            </>
          )}
        </Paper>

        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 2 }}>
          Sample data for this frontend demo. Nothing is sent to a server.
        </Typography>
      </Container>

      <SiteFooter />

      <HistoryDetailsDialog
        record={selectedRecord}
        open={Boolean(selectedRecord)}
        onClose={() => setSelectedRecord(null)}
      />
    </Box>
  );
}
