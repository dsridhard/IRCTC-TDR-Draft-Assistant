import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Container, AppBar, Toolbar, Typography, Box, Avatar, Button, IconButton } from '@mui/material';
import TrainIcon from '@mui/icons-material/Train';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LogoutIcon from '@mui/icons-material/Logout';
import axios from 'axios';
import LandingPage from './LandingPage';
import SituationDashboard from './SituationDashboard';
import TdrForm from './TdrForm';

function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Check if a valid user session cookie exists on application load or path changes
  const checkUserSession = () => {
    axios.get('http://localhost:5000/api/check-session', { withCredentials: true })
      .then(res => {
        if (res.data.authenticated) {
          setUser(res.data.user);
        } else {
          setUser(null);
        }
      })
      .catch(err => console.error("Session verification dropped.", err));
  };

  useEffect(() => {
    checkUserSession();
  }, [location.pathname]); // Re-verify whenever paths change to keep navbar synced

  // 2. Clear Session Cookies and Reset Context on Logout
  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, { withCredentials: true });
      setUser(null);
      navigate('/');
    } catch (err) {
      console.error("Logout request faulted.", err);
    }
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: '#f4f6f8' }}>
      {/* Universal Header Navbar */}
      <AppBar position="static" sx={{ bgcolor: '#1565c0', mb: 4 }}>
        <Toolbar>
          <TrainIcon sx={{ mr: 2 }} />
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ flexGrow: 1, fontWeight: 'bold', cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            IRCTC TDR Email Draft Assistant
          </Typography>
          
          {/* Action buttons show up contextually if user state is loaded */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {location.pathname.startsWith('/file-tdr') && (
              <Button 
                color="inherit" 
                size="small" 
                startIcon={<ArrowBackIcon />} 
                onClick={() => navigate('/dashboard')}
                sx={{ textTransform: 'none' }}
              >
                Change Situation
              </Button>
            )}

            {user && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Avatar sx={{ bgcolor: '#fff', color: '#1565c0', width: 32, height: 32, fontWeight: 'bold' }}>
                    {user.name.charAt(0)}
                  </Avatar>
                  <Typography variant="subtitle2" sx={{ display: { xs: 'none', sm: 'block' } }}>
                    {user.name}
                  </Typography>
                </Box>
                
                <IconButton color="inherit" onClick={handleLogout} title="Log Out" size="small">
                  <LogoutIcon fontSize="small" />
                </IconButton>
              </Box>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main Core View Router Wrapper */}
      <Container maxWidth="md">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          {/* Routes are unblocked from hard checks so users pick situations seamlessly */}
          <Route path="/dashboard" element={<SituationDashboard />} />
          <Route path="/file-tdr" element={<TdrForm />} />
        </Routes>
      </Container>
    </Box>
  );
}

export default App;