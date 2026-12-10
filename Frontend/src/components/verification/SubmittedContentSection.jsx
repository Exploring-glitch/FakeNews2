import { useState } from 'react';
import { Box, Button, Link, Paper, Stack, Typography } from '@mui/material';
import AudiotrackIcon from '@mui/icons-material/Audiotrack';
import ImageIcon from '@mui/icons-material/Image';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import LinkIcon from '@mui/icons-material/Link';
import MovieIcon from '@mui/icons-material/Movie';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import TextFieldsIcon from '@mui/icons-material/TextFields';
import ContentTypeChip from '../history/ContentTypeChip';
import { isValidHttpUrl } from '../../router/verificationResultStore';

function isSafePreviewUrl(url, kind) {
  if (typeof url !== 'string' || !url.trim()) return false;
  if (url.startsWith('blob:')) return true;
  if (kind === 'Image' && url.startsWith('data:image/')) return true;
  if (kind === 'Video' && url.startsWith('data:video/')) return true;
  if (kind === 'Audio' && url.startsWith('data:audio/')) return true;
  return isValidHttpUrl(url);
}

function MediaIcon({ contentType }) {
  if (contentType === 'Image') return <ImageIcon sx={{ color: '#4f8a76' }} aria-hidden="true" />;
  if (contentType === 'Video') return <MovieIcon sx={{ color: '#c06a8c' }} aria-hidden="true" />;
  if (contentType === 'Audio') return <AudiotrackIcon sx={{ color: '#a8894f' }} aria-hidden="true" />;
  if (contentType === 'URL') return <LinkIcon sx={{ color: '#5f7ea6' }} aria-hidden="true" />;
  return <TextFieldsIcon sx={{ color: '#5f6fb8' }} aria-hidden="true" />;
}

export default function SubmittedContentSection({ result }) {
  const [failedPreviewUrl, setFailedPreviewUrl] = useState(null);
  const contentType = result?.contentType || 'Text';
  const submitted = result?.submitted || {};
  const textContent = submitted.content?.trim() || '';
  const fileName = submitted.fileName?.trim() || '';
  const previewUrl = submitted.previewUrl?.trim() || '';
  const originLabel = submitted.originLabel?.trim() || '';

  const canShowPreview =
    Boolean(previewUrl) &&
    failedPreviewUrl !== previewUrl &&
    isSafePreviewUrl(previewUrl, contentType);

  const isUrlContent = contentType === 'URL' && isValidHttpUrl(textContent);

  return (
    <Paper
      component="section"
      aria-labelledby="submitted-content-heading"
      elevation={0}
      sx={{
        p: { xs: 2.25, sm: 3 },
        borderRadius: { xs: '18px', sm: '24px' },
        border: '1px solid #f0e6f2',
        bgcolor: '#ffffff',
        boxShadow: '0 12px 32px rgba(180, 150, 200, 0.08)',
      }}
    >
      <Stack spacing={2}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}
        >
          <Typography
            id="submitted-content-heading"
            component="h2"
            variant="h6"
            sx={{ color: '#5f5a86', fontWeight: 900 }}
          >
            Submitted Content
          </Typography>
          <ContentTypeChip contentType={contentType} />
        </Stack>

        {contentType === 'Text' && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.75, sm: 2.25 },
              borderRadius: '16px',
              bgcolor: '#fbfaff',
              border: '1px solid #ece8f7',
            }}
          >
            <Typography
              sx={{
                color: '#4a4268',
                lineHeight: 1.8,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {textContent || 'No text content was provided.'}
            </Typography>
          </Paper>
        )}

        {contentType === 'URL' && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 1.75, sm: 2.25 },
              borderRadius: '16px',
              bgcolor: '#f5fbff',
              border: '1px solid #d5ecfa',
            }}
          >
            <Stack spacing={1.25}>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                <LinkIcon sx={{ color: '#5f7ea6', mt: 0.2, flexShrink: 0 }} aria-hidden="true" />
                {isUrlContent ? (
                  <Link
                    href={textContent}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                    sx={{
                      color: '#4f7ea6',
                      fontWeight: 700,
                      wordBreak: 'break-all',
                      lineHeight: 1.6,
                    }}
                  >
                    {textContent}
                  </Link>
                ) : (
                  <Typography sx={{ color: '#4a4268', lineHeight: 1.7, wordBreak: 'break-word' }}>
                    {textContent || 'No URL was provided.'}
                  </Typography>
                )}
              </Stack>

              {isUrlContent && (
                <Box>
                  <Button
                    component="a"
                    href={textContent}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    variant="outlined"
                    endIcon={<OpenInNewRoundedIcon />}
                    sx={{
                      borderRadius: 999,
                      borderColor: '#cbe9f8',
                      color: '#4f7ea6',
                      fontWeight: 800,
                      '&:hover': { bgcolor: '#eaf8ff', borderColor: '#a8d9f3' },
                    }}
                  >
                    Open submitted link
                  </Button>
                </Box>
              )}
            </Stack>
          </Paper>
        )}

        {(contentType === 'Image' || contentType === 'Video' || contentType === 'Audio') && (
          <Stack spacing={1.5}>
            {canShowPreview && contentType === 'Image' && (
              <Box
                sx={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid #ece8f7',
                  bgcolor: '#fbfaff',
                  maxHeight: 320,
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <Box
                  component="img"
                  src={previewUrl}
                  alt={fileName ? `Submitted image preview: ${fileName}` : 'Submitted image preview'}
                  onError={() => setFailedPreviewUrl(previewUrl)}
                  sx={{ maxWidth: '100%', maxHeight: 320, objectFit: 'contain', display: 'block' }}
                />
              </Box>
            )}

            {canShowPreview && contentType === 'Video' && (
              <Box
                component="video"
                controls
                src={previewUrl}
                onError={() => setFailedPreviewUrl(previewUrl)}
                sx={{
                  width: '100%',
                  maxHeight: 320,
                  borderRadius: '16px',
                  border: '1px solid #ece8f7',
                  bgcolor: '#1f1b2e',
                }}
              />
            )}

            {canShowPreview && contentType === 'Audio' && (
              <Box
                sx={{
                  p: 2,
                  borderRadius: '16px',
                  bgcolor: '#fbfaff',
                  border: '1px solid #ece8f7',
                }}
              >
                <Box
                  component="audio"
                  controls
                  src={previewUrl}
                  onError={() => setFailedPreviewUrl(previewUrl)}
                  sx={{ width: '100%' }}
                />
              </Box>
            )}

            <Paper
              elevation={0}
              sx={{
                p: { xs: 1.75, sm: 2.25 },
                borderRadius: '16px',
                bgcolor: '#fbfaff',
                border: '1px solid #ece8f7',
              }}
            >
              <Stack spacing={1.25}>
                {fileName && (
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <InsertDriveFileOutlinedIcon sx={{ color: '#6f7fe0', fontSize: 20 }} aria-hidden="true" />
                    <Typography variant="body2" sx={{ color: '#4a4268', fontWeight: 800, wordBreak: 'break-word' }}>
                      File: {fileName}
                    </Typography>
                  </Stack>
                )}

                <Stack direction="row" spacing={1.25} sx={{ alignItems: 'flex-start' }}>
                  <Box sx={{ mt: 0.2, flexShrink: 0 }}>
                    <MediaIcon contentType={contentType} />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        color: '#4a4268',
                        lineHeight: 1.75,
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                      }}
                    >
                      {textContent || `No ${contentType.toLowerCase()} description or link was provided.`}
                    </Typography>

                    {isValidHttpUrl(textContent) && (
                      <Link
                        href={textContent}
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="hover"
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.4,
                          mt: 0.75,
                          color: '#6f7fe0',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                        }}
                      >
                        Open submitted media link
                        <OpenInNewRoundedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                      </Link>
                    )}

                    {!canShowPreview && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
                        {contentType} file upload preview and automated media inspection are not available in this
                        frontend-only demo.
                      </Typography>
                    )}
                  </Box>
                </Stack>
              </Stack>
            </Paper>
          </Stack>
        )}

        {originLabel && (
          <Typography variant="caption" color="text.secondary">
            Recorded origin: {originLabel}
          </Typography>
        )}
      </Stack>
    </Paper>
  );
}
