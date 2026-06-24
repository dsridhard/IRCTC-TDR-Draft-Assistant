import * as React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

// Icons for the 6 real-world IRCTC situations
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CancelIcon from '@mui/icons-material/Cancel';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import AltRouteIcon from '@mui/icons-material/AltRoute';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';

const situations = [
  {
    id: "train_delayed",
    title: "Train Delayed > 3 Hours",
    icon: <AccessTimeIcon sx={{ fontSize: 36, color: '#f59e0b', mb: 1.5 }} />,
    desc: "Train is running late by over 3 hours and the passenger chose not to travel."
  },
  {
    id: "train_cancelled",
    title: "Train Cancelled / Diverted",
    icon: <CancelIcon sx={{ fontSize: 36, color: '#ef4444', mb: 1.5 }} />,
    desc: "Train cancelled by Railways or diverted without touching your destination."
  },
  {
    id: "ac_failure",
    title: "AC Failure in Coach",
    icon: <AcUnitIcon sx={{ fontSize: 36, color: '#06b6d4', mb: 1.5 }} />,
    desc: "AC not working in an AC class coach; traveling without the proper facility."
  },
  {
    id: "wrong_coach_class",
    title: "Differed Coach / Lower Class",
    icon: <AltRouteIcon sx={{ fontSize: 36, color: '#6366f1', mb: 1.5 }} />,
    desc: "Forced to travel in a lower class or accommodated in a completely different coach."
  },
  {
    id: "passenger_discharged",
    title: "Partially Travelled / Discharged",
    icon: <AirlineSeatReclineNormalIcon sx={{ fontSize: 36, color: '#10b981', mb: 1.5 }} />,
    desc: "Missing intermediate connections, discharged due to illness, or partial cancellation."
  },
  {
    id: "wrong_fare_charged",
    title: "Clerical / Personal Errors",
    icon: <ReportProblemIcon sx={{ fontSize: 36, color: '#ec4899', mb: 1.5 }} />,
    desc: "Wrong fare charged by railways, or personal delays causing missed trains."
  }
];

function SituationDashboard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Read current URL parameter to match active selection if returning to this page
  const currentParam = searchParams.get('situation');
  const [selectedSituation, setSelectedSituation] = React.useState(currentParam || null);

  const handleSelect = (title) => {
    setSelectedSituation(title);
    
    // Smooth delay allows the selection background color change to animate before redirecting
    setTimeout(() => {
      navigate(`/file-tdr?situation=${encodeURIComponent(title)}`);
    }, 200);
  };

  return (
    <Box sx={{ width: '100%', py: 2 }}>
      {/* Informational Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h5" fontWeight="600" color="text.primary" gutterBottom>
          Select Your Train Situation
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Choose the exact operational event that occurred during your booking to check eligibility.
        </Typography>
      </Box>

      {/* Modern Grid System Wrapper */}
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          // 260px minimum width naturally pushes exactly 3 cards wide on standard laptop screens
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(260px, 100%), 1fr))',
          gap: 3,
        }}
      >
        {situations.map((sit) => (
          <Card 
            key={sit.id}
            elevation={selectedSituation === sit.title ? 4 : 1}
            sx={{ 
              borderRadius: 3,
              border: selectedSituation === sit.title ? '1px solid #1565c0' : '1px solid #e2e8f0',
              transition: 'transform 0.2s, box-shadow 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
                boxShadow: '0 6px 16px rgba(0,0,0,0.08)'
              }
            }}
          >
            <CardActionArea
              onClick={() => handleSelect(sit.title)}
              data-active={selectedSituation === sit.title ? '' : undefined}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                '&[data-active]': {
                  backgroundColor: 'action.selected',
                  '&:hover': {
                    backgroundColor: 'action.selectedHover',
                  },
                },
              }}
            >
              <CardContent 
                sx={{ 
                  height: '100%', 
                  textAlign: 'center', 
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                {/* Situation Icon rendering natively */}
                {sit.icon}

                <Typography variant="h6" fontWeight="600" sx={{ fontSize: '1.05rem', mb: 1 }}>
                  {sit.title}
                </Typography>
                
                <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.4 }}>
                  {sit.desc}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default SituationDashboard;