import { useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Paper,
  Typography,
} from '@mui/material';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import PremiumSectionHeading from './PremiumSectionHeading';
import { premiumFaqs } from '../../data/premiumContent';
import { premiumSectionPaperSx } from './premiumStyles';
import './premiumAnimations.css';

export default function FaqSection() {
  const [expandedFaq, setExpandedFaq] = useState(premiumFaqs[0]?.question ?? false);

  return (
    <Paper elevation={0} component="section" aria-labelledby="faq-heading" sx={{ ...premiumSectionPaperSx, mt: { xs: 3, md: 4 } }}>
      <PremiumSectionHeading
        id="faq-heading"
        eyebrow="Questions, answered"
        icon={<HelpOutlineRoundedIcon />}
        title="Frequently Asked Questions"
        description="Straight answers about what is available now and what is still planned."
      />

      <Box sx={{ mt: { xs: 2.5, md: 3.25 }, maxWidth: 860, mx: 'auto' }}>
        {premiumFaqs.map((faq, index) => (
          <Accordion
            key={faq.question}
            expanded={expandedFaq === faq.question}
            onChange={(event, isOpening) => setExpandedFaq(isOpening ? faq.question : false)}
            disableGutters
            elevation={0}
            sx={{
              mb: 1.25,
              border: '1px solid #f0e6f2',
              borderRadius: '16px !important',
              bgcolor: index % 2 === 0 ? '#fffafc' : '#ffffff',
              overflow: 'hidden',
              '&::before': { display: 'none' },
              '&.Mui-expanded': { mb: 1.25, boxShadow: '0 10px 24px rgba(150, 130, 180, 0.1)' },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreRoundedIcon sx={{ color: '#6f7fe0' }} />}
              aria-controls={`premium-faq-panel-${index}`}
              id={`premium-faq-header-${index}`}
              sx={{
                px: { xs: 1.75, sm: 2.25 },
                py: { xs: 0.5, sm: 0.75 },
                '& .MuiAccordionSummary-content': { my: 1.1 },
              }}
            >
              <Typography sx={{ color: '#4a4268', fontWeight: 800, fontSize: { xs: '0.92rem', sm: '1rem' }, lineHeight: 1.5 }}>
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: { xs: 1.75, sm: 2.25 }, pb: { xs: 1.75, sm: 2 }, pt: 0 }}>
              <Typography variant="body2" sx={{ color: '#6f688c', lineHeight: 1.75 }}>
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Paper>
  );
}
