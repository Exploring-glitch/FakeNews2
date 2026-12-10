import { useMemo, useState } from 'react';
import { Box, Chip, Container, Paper, Stack, Typography } from '@mui/material';
import CampaignIcon from '@mui/icons-material/Campaign';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import NewspaperOutlinedIcon from '@mui/icons-material/NewspaperOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SiteFooter from '../components/site/SiteFooter';
import SiteNavbar from '../components/site/SiteNavbar';
import FeaturedNewsCard from '../components/news/FeaturedNewsCard';
import NewsCard from '../components/news/NewsCard';
import NewsEmptyState from '../components/news/NewsEmptyState';
import NewsFilters from '../components/news/NewsFilters';
import StayUpdatedSection from '../components/news/StayUpdatedSection';
import { newsArticles } from '../data/newsData';
import { navigate, ROUTES } from '../router/hashRoute';

const sortedArticles = [...newsArticles].sort(
  (first, second) => new Date(second.publishedAt) - new Date(first.publishedAt),
);

export default function NewsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All News');

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sortedArticles.filter((article) => {
      const matchesCategory = category === 'All News' || article.category === category;
      const searchableText = [
        article.headline,
        article.summary,
        article.category,
        article.source,
        article.keywords.join(' '),
      ]
        .join(' ')
        .toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [category, search]);

  const featuredArticle = filteredArticles.find((article) => article.featured) || null;
  const latestArticles = featuredArticle
    ? filteredArticles.filter((article) => article.id !== featuredArticle.id)
    : filteredArticles;

  const isFiltered = Boolean(search.trim()) || category !== 'All News';

  const resetFilters = () => {
    setSearch('');
    setCategory('All News');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', position: 'relative', overflowX: 'hidden' }}>
      <SiteNavbar
        activePage="news"
        onHome={() => navigate(ROUTES.home)}
        onNews={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onHistory={() => navigate(ROUTES.history)}
      />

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
            icon={<NewspaperOutlinedIcon />}
            label="Curated news, clearly sourced"
            sx={{ mb: 2, bgcolor: '#eaf8ff', color: '#5f7ea6', fontWeight: 700 }}
          />
          <Typography
            component="h1"
            variant="h2"
            sx={{
              fontSize: { xs: '2.1rem', sm: '2.8rem', md: '3.5rem' },
              lineHeight: 1.1,
              color: '#6f7fe0',
              textShadow: '2px 2px 0 #ffe1ec',
            }}
          >
            Stay Informed. Stay Ahead.
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ mt: 1.5, maxWidth: 720, mx: 'auto', fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.7 }}
          >
            Explore the latest news, understand what&apos;s happening around you, and always verify before you share.
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ mt: 2.25, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <Chip
              icon={<VerifiedOutlinedIcon />}
              label="Featuring The Times of India"
              size="small"
              sx={{ bgcolor: '#e8fbf3', color: '#4f8a76', fontWeight: 700 }}
            />
            <Chip
              icon={<FactCheckIcon />}
              label="Original summaries, not copied articles"
              size="small"
              sx={{ bgcolor: '#eef0ff', color: '#5f6bb0', fontWeight: 700 }}
            />
          </Stack>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, sm: 2.25 },
            mb: { xs: 3, md: 4 },
            borderRadius: { xs: '16px', sm: '22px' },
            border: '1px solid #f0e6f2',
            bgcolor: '#ffffff',
            boxShadow: '0 10px 28px rgba(180, 150, 200, 0.1)',
          }}
        >
          <NewsFilters
            search={search}
            onSearchChange={setSearch}
            category={category}
            onCategoryChange={setCategory}
            resultCount={filteredArticles.length}
          />
        </Paper>

        {filteredArticles.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              borderRadius: { xs: '18px', sm: '24px' },
              border: '1px solid #f0e6f2',
              bgcolor: '#ffffff',
              boxShadow: '0 16px 40px rgba(180, 150, 200, 0.1)',
            }}
          >
            <NewsEmptyState onReset={resetFilters} />
          </Paper>
        ) : (
          <>
            {featuredArticle ? (
              <Box component="section" aria-labelledby="featured-news-heading" sx={{ mb: { xs: 3, md: 4 } }}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={0.75}
                  sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', mb: 1.5 }}
                >
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: '12px',
                        display: 'grid',
                        placeItems: 'center',
                        bgcolor: '#ffe7f1',
                        color: '#c06a8c',
                      }}
                    >
                      <CampaignIcon fontSize="small" />
                    </Box>
                    <Typography id="featured-news-heading" variant="h5" sx={{ color: '#5f5a86', fontWeight: 900 }}>
                      Featured News
                    </Typography>
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    One story worth your time
                  </Typography>
                </Stack>
                <FeaturedNewsCard article={featuredArticle} />
              </Box>
            ) : null}

            {latestArticles.length > 0 ? (
              <Box component="section" aria-labelledby="latest-news-heading">
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={0.75}
                  sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', mb: 1.5 }}
                >
                  <Typography id="latest-news-heading" variant="h5" sx={{ color: '#5f5a86', fontWeight: 900 }}>
                    Latest News
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {latestArticles.length} {latestArticles.length === 1 ? 'story' : 'stories'}
                    {isFiltered ? ' match your filters' : ''}
                  </Typography>
                </Stack>

                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: 'minmax(0, 1fr)',
                      sm: 'repeat(2, minmax(0, 1fr))',
                      lg: 'repeat(3, minmax(0, 1fr))',
                    },
                    gap: { xs: 2, md: 2.5 },
                  }}
                >
                  {latestArticles.map((article) => (
                    <NewsCard key={article.id} article={article} />
                  ))}
                </Box>
              </Box>
            ) : null}
          </>
        )}

        <StayUpdatedSection />
      </Container>

      <SiteFooter />
    </Box>
  );
}
