import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, Button, Container, Typography, Grid, Card, 
  CardContent, Stack, Alert, AlertTitle 
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import EmailIcon from '@mui/icons-material/Email';
import RateReviewIcon from '@mui/icons-material/RateReview';

function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <AssignmentTurnedInIcon fontSize="large" color="primary" />,
      title: "Eligibility Checker",
      desc: "Instantly check if your train delay, cancellation, or medical emergency qualifies for a full refund under official IRCTC rules."
    },
    {
      icon: <EmailIcon fontSize="large" color="success" />,
      title: "Automated Mail Drafting",
      desc: "Stop worrying about clauses. The tool dynamically constructs the perfect legal application text complete with passenger matrix formatting."
    },
    {
      icon: <RateReviewIcon fontSize="large" color="secondary" />,
      title: "Verification Setup",
      desc: "Provide your IRCTC profile email right before writing details. Our local compiler extracts clean registration titles instantly."
    }
  ];

  return (
    <Box sx={{ width: '100%', py: 2 }}>
      {/* Hero Section */}
      <Box sx={{ bgcolor: '#1e3a8a', color: 'white', py: 8, px: 2, textAlign: 'center', borderRadius: 3, mb: 4 }}>
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" gutterBottom fontWeight="700">
            Simplify Your IRCTC TDR Refund Requests
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, fontWeight: 300 }}>
            An intelligent wizard that checks criteria, manages passenger tables, and constructs structural complaint letters seamlessly.
          </Typography>
          
          <Button
            variant="contained"
            size="large"
            color="error"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/dashboard')}
            sx={{ 
              px: 4, 
              py: 1.5, 
              textTransform: 'none', 
              fontSize: '1.2rem', 
              borderRadius: 2,
              boxShadow: '0px 4px 14px rgba(0, 0, 0, 0.2)',
              fontWeight: 600
            }}
          >
            File TDR Request Wizard
          </Button>
        </Container>
      </Box>

      {/* Critical Information Callout */}
      <Alert severity="warning" sx={{ mb: 4, borderRadius: 2 }}>
        <AlertTitle sx={{ fontWeight: 'bold' }}>Important Notice Regarding Account Matching</AlertTitle>
        For successful processing by Indian Railways refund cells, you must provide the **exact same email address** that is registered on the IRCTC ticketing profile used to book your train ticket.
      </Alert>

      {/* Features Grid Layout */}
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 600, textAlign: 'center' }} color="text.primary">
        How the Automated Wizard Streamlines the Process
      </Typography>
      
      <Grid container spacing={3}>
        {features.map((f, i) => (
          <Grid item xs={12} md={4} key={i} sx={{ display: 'flex' }}>
            <Card sx={{ width: '100%', height: '100%', borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.03)', border: '1px solid #e2e8f0' }}>
              <CardContent sx={{ h: '100%' }}>
                <Stack spacing={2} alignItems="center" textAlign="center" sx={{ pt: 1 }}>
                  <Box>{f.icon}</Box>
                  <Typography variant="h6" fontWeight="600">{f.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem', lineHeight: 1.5 }}>
                    {f.desc}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default LandingPage;