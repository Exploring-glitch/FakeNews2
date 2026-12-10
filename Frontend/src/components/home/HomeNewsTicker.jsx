import { Fragment } from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import { newsArticlePath } from '../../router/hashRoute';
import './HomeNewsTicker.css';

function TickerGroup({ articles, clone = false }) {
  return (
    <div className={`news-ticker__group${clone ? ' news-ticker__group--clone' : ''}`} aria-hidden={clone ? 'true' : undefined}>
      {articles.map((article) => (
        <Fragment key={`${clone ? 'clone-' : ''}${article.id}`}>
          <a
            className="news-ticker__item"
            href={`#${newsArticlePath(article.slug)}`}
            tabIndex={clone ? -1 : undefined}
            aria-hidden={clone ? 'true' : undefined}
          >
            {article.homeLabel}
          </a>
          <span className="news-ticker__separator" aria-hidden="true">
            →
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export default function HomeNewsTicker({ articles }) {
  if (!articles?.length) return null;

  return (
    <Box
      component="section"
      aria-label="Current news ticker"
      sx={{
        bgcolor: '#fff0f7',
        borderBottom: '2px dashed #f3c9da',
        py: 1,
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Stack direction="row" spacing={{ xs: 1, sm: 1.5 }} sx={{ alignItems: 'center', minWidth: 0 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexShrink: 0 }}>
            <Box
              aria-hidden="true"
              sx={{
                display: { xs: 'none', sm: 'block' },
                width: 9,
                height: 9,
                borderRadius: '50%',
                bgcolor: '#ff7fa8',
                boxShadow: '0 0 0 4px #ffe3ec',
              }}
            />
            <Typography
              component="span"
              sx={{
                bgcolor: '#ffdeea',
                color: '#8a4f68',
                borderRadius: 999,
                px: { xs: 1, sm: 1.25 },
                py: 0.45,
                fontSize: { xs: '0.66rem', sm: '0.74rem' },
                fontWeight: 900,
                letterSpacing: '0.08em',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
              }}
            >
              CURRENT NEWS:
            </Typography>
          </Stack>

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              borderLeft: '1px solid #f3c9da',
              pl: { xs: 1, sm: 1.5 },
            }}
          >
            <div className="news-ticker" role="region" aria-label="Scrolling current news headlines">
              <div className="news-ticker__viewport">
                <div className="news-ticker__track">
                  <TickerGroup articles={articles} />
                  <TickerGroup articles={articles} clone />
                </div>
              </div>
            </div>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
