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
        position: 'relative',
        zIndex: 1,
        bgcolor: '#fff2f7',
        borderBottom: '1px solid #f3d9e7',
        py: 1,
        overflow: 'hidden',
        '@media (max-width: 600px)': { py: 0.75 },
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction="row"
          sx={{
            alignItems: 'center',
            minWidth: 0,
            gap: 1.5,
            '@media (max-width: 600px)': { gap: 0.5 },
          }}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: 'center',
              flexShrink: 0,
              gap: 1,
              '@media (max-width: 600px)': { gap: 0.5 },
            }}
          >
            <Box
              aria-hidden="true"
              sx={{
                width: 9,
                height: 9,
                flexShrink: 0,
                borderRadius: '50%',
                bgcolor: '#f06292',
                boxShadow: '0 0 0 4px #ffe3ec',
              }}
            />
            <Typography
              component="span"
              sx={{
                bgcolor: '#ffdeea',
                color: '#723952',
                border: '1px solid #f6cadb',
                borderRadius: 999,
                px: 1.25,
                py: 0.4,
                fontSize: '0.72rem',
                fontWeight: 900,
                letterSpacing: '0.07em',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                '@media (max-width: 600px)': {
                  px: 0.65,
                  py: 0.22,
                  fontSize: '0.6rem',
                  letterSpacing: '0.03em',
                },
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
              pl: 1.5,
              '@media (max-width: 600px)': {
                borderLeft: 'none',
                pl: 0.25,
              },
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
