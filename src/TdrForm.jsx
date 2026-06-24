import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Box, Stepper, Step, StepLabel, Button, Typography, Paper, 
  FormControl, InputLabel, Select, MenuItem, TextField, Grid, 
  IconButton, Divider, Card, CardContent, Alert
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import EmailIcon from '@mui/icons-material/Email';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';

// Import the official frontend Google OAuth hook
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';

import { TDR_RULES } from './tdrRulesData';

const steps = ['Select TDR Reason', 'Journey & Passenger Details', 'Generate Output Draft'];

function TdrForm() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preSelectedSituation = searchParams.get('situation') || '';

  // Application Workflow Core State
  const [activeStep, setActiveStep] = useState(0);
  const [user, setUser] = useState(null);
  const [selectedMajor, setSelectedMajor] = useState(preSelectedSituation);
  const [selectedSub, setSelectedSub] = useState(null);
  const [pnrNo, setPnrNo] = useState('');
  const [trainNo, setTrainNo] = useState('');
  const [passengers, setPassengers] = useState([]); 
  const [generatedDraft, setGeneratedDraft] = useState(null);
  const [authError, setAuthError] = useState('');

  // 1. Core Verification Hook to keep user session active on tab refreshes
  useEffect(() => {
    axios.get('http://localhost:5000/api/check-session', { withCredentials: true })
      .then(res => {
        if (res.data.authenticated) {
          setUser(res.data.user);
        }
      })
      .catch(err => console.error("Session sync failed.", err));
  }, []);

  useEffect(() => {
    if (preSelectedSituation) {
      setSelectedMajor(preSelectedSituation);
      setSelectedSub(null); 
    }
  }, [preSelectedSituation]);

  // 2. Google OAuth Front-end Popup Handler Setup
  const loginWithGooglePopup = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setAuthError('');
      try {
        // Send the secure temporary authorization code straight to your backend server
        const res = await axios.post('http://localhost:5000/api/auth/google', {
          code: tokenResponse.code
        }, { withCredentials: true }); // Crucial to accept cookies passing through
        
        if (res.data.authenticated) {
          setUser(res.data.user);
          setActiveStep(1); // Advance directly to passenger input step!
        }
      } catch (err) {
        setAuthError('Authentication sequence handshake failed.');
        console.error(err);
      }
    },
    onError: () => setAuthError('Google login popup window closed unexpectedly.'),
    flow: 'auth-code', // Sets up standard secure authorization code exchange flow
  });

  const handleMajorChange = (e) => {
    setSelectedMajor(e.target.value);
    setSelectedSub(null);
  };

  const handleSubChange = (e) => {
    const subId = e.target.value;
    const majorDoc = TDR_RULES.find(r => r.major_condition === selectedMajor);
    const subDoc = majorDoc?.sub_conditions.find(s => s.sub_id === subId);
    setSelectedSub(subDoc || null);
  };

  const handleAddPassenger = () => {
    if (passengers.length < 5) { 
      setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
    }
  };

  const handlePassengerUpdate = (index, field, val) => {
    const updated = [...passengers];
    updated[index][field] = val;
    setPassengers(updated);
  };

  const handleRemovePassenger = (index) => {
    setPassengers(passengers.filter((_, i) => i !== index));
  };

  // 3. Control Multi-Step Progress Transitions
  const handleNextSubmit = () => {
    // Intercept Step 1: Force secure popup authentication if user object is null
    if (activeStep === 0 && !user) {
      loginWithGooglePopup();
      return;
    }

    // Step 2: Compile Email Dynamic Elements
    if (activeStep === 1) {
      const formattedPassengers = passengers.length > 0 
        ? passengers.map((p, index) => `   - Passenger ${index + 2}: ${p.name} (Age: ${p.age}, Gender: ${p.gender})`).join('\n')
        : "   - No co-passengers added.";

      let compiledBody = selectedSub.email_template
        .replace(/{{trainNo}}/g, trainNo)
        .replace(/{{pnrNo}}/g, pnrNo)
        .replace(/{{primaryUser}}/g, user.name)
        .replace(/{{passengers}}/g, formattedPassengers);

      setGeneratedDraft({
        subject: `TDR REFUND APPLICATION - PNR: ${pnrNo} (TRAIN: ${trainNo})`,
        body: compiledBody
      });
    }

    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleReset = () => navigate('/dashboard');

  const activeMajorDoc = TDR_RULES.find(r => r.major_condition === selectedMajor);

  return (
    <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0px 4px 20px rgba(0,0,0,0.05)' }}>
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}><StepLabel>{label}</StepLabel></Step>
        ))}
      </Stepper>

      {/* STEP 1: DROPDOWNS */}
      {activeStep === 0 && (
        <Box sx={{ minHeight: 220 }}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 500 }}>Specify Filing Reason</Typography>
          
          {authError && <Alert severity="error" sx={{ mb: 3 }}>{authError}</Alert>}

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, alignItems: 'flex-start', width: '100%', mb: 2 }}>
            <FormControl sx={{ minWidth: 240, width: 'max-content', maxWidth: '100%' }}>
              <InputLabel>Major Condition</InputLabel>
              <Select value={selectedMajor} label="Major Condition" onChange={handleMajorChange} autoWidth>
                {TDR_RULES.map((r, idx) => (
                  <MenuItem key={idx} value={r.major_condition}>{r.major_condition}</MenuItem>
                ))}
              </Select>
            </FormControl>

            {selectedMajor && (
              <FormControl sx={{ minWidth: 280, width: 'max-content', maxWidth: '100%' }}>
                <InputLabel>Specific Reason / Sub Clause</InputLabel>
                <Select value={selectedSub?.sub_id || ''} label="Specific Reason / Sub Clause" onChange={handleSubChange} autoWidth>
                  {activeMajorDoc?.sub_conditions.map((sub) => (
                    <MenuItem key={sub.sub_id} value={sub.sub_id}>{sub.text}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          </Box>

          {selectedSub && !selectedSub.is_eligible && (
            <Alert severity="error" sx={{ mt: 4, borderRadius: 2 }}>
              <Typography variant="subtitle2" fontWeight="bold">Not Eligible for Refund TDR Request</Typography>
              {selectedSub.reason}
            </Alert>
          )}

          {selectedSub && selectedSub.is_eligible && !user && (
            <Alert severity="info" sx={{ mt: 3, borderRadius: 2 }}>
              Clicking <strong>Next</strong> will open a secure window to log in with your IRCTC-registered Gmail address.
            </Alert>
          )}
        </Box>
      )}

      {/* STEP 2: FIELDS AND DYNAMIC FORMS */}
      {activeStep === 1 && user && (
        <Box sx={{ minHeight: 220 }}>
          <Typography variant="h6" sx={{ mb: 3, fontWeight: 500 }}>Travel & Ticket Information</Typography>
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="10-Digit PNR Number" value={pnrNo} onChange={(e) => setPnrNo(e.target.value.replace(/\D/g, '').substring(0,10))} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="5-Digit Train Number" value={trainNo} onChange={(e) => setTrainNo(e.target.value.replace(/\D/g, '').substring(0,5))} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Primary Booking Passenger Name"  value={user.name} helperText={`Logged in as ${user.email}`} />
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold">Co-Passengers ({passengers.length + 1} / 6 Total)</Typography>
            <Button variant="outlined" startIcon={<AddIcon />} size="small" onClick={handleAddPassenger} disabled={passengers.length >= 5}>
              Add Co-Passenger
            </Button>
          </Box>

          {passengers.map((passenger, index) => (
            <Card variant="outlined" key={index} sx={{ mb: 2, bgcolor: '#fafafa' }}>
              <CardContent sx={{ py: '16px !important' }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} sm={5}>
                    <TextField fullWidth size="small" label={`Passenger #${index + 2} Name`} value={passenger.name} onChange={(e) => handlePassengerUpdate(index, 'name', e.target.value)} />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField fullWidth size="small" label="Age" type="number" value={passenger.age} onChange={(e) => handlePassengerUpdate(index, 'age', e.target.value)} />
                  </Grid>
                  <Grid item xs={4} sm={3}>
                    <FormControl fullWidth size="small">
                      <InputLabel>Gender</InputLabel>
                      <Select value={passenger.gender} label="Gender" onChange={(e) => handlePassengerUpdate(index, 'gender', e.target.value)}>
                        <MenuItem value="Male">Male</MenuItem>
                        <MenuItem value="Female">Female</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={2} sm={1} textAlign="center">
                    <IconButton color="error" onClick={() => handleRemovePassenger(index)}><DeleteIcon /></IconButton>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* STEP 3: RESULT COMPILATION */}
      {activeStep === 2 && generatedDraft && (
        <Box>
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>Draft compiled smoothly using your verified Google Identity profile.</Alert>
          <Box sx={{ bgcolor: '#2d3748', color: '#fff', p: 3, borderRadius: 2, fontFamily: 'monospace', mb: 3 }}>
            <Typography variant="subtitle2" sx={{ color: '#a0aec0', mb: 1, borderBottom: '1px solid #4a5568', pb: 1 }}>
              <strong>SUBJECT:</strong> {generatedDraft.subject}
            </Typography>
            <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>{generatedDraft.body}</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="contained" color="secondary" startIcon={<ContentCopyIcon />} onClick={() => { navigator.clipboard.writeText(`Subject: ${generatedDraft.subject}\n\n${generatedDraft.body}`); alert("Copied!"); }}>Copy Text</Button>
            <Button variant="outlined" startIcon={<EmailIcon />} href={`mailto:etickets@irctc.co.in?subject=${encodeURIComponent(generatedDraft.subject)}&body=${encodeURIComponent(generatedDraft.body)}`}>Open Native Mail App</Button>
          </Box>
        </Box>
      )}

      {/* FOOTER ACTIONS */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4, pt: 2, borderTop: '1px solid #e0e0e0' }}>
        {activeStep > 0 && activeStep < 2 && <Button onClick={handleBack} variant="text">Back</Button>}
        {activeStep === steps.length ? (
          <Button onClick={handleReset} variant="contained" color="primary">Draft New Request</Button>
        ) : (
          activeStep < 2 && (
            <Button
              variant="contained"
              onClick={handleNextSubmit}
              disabled={
                (activeStep === 0 && (!selectedSub || !selectedSub.is_eligible)) ||
                (activeStep === 1 && (!pnrNo || !trainNo || pnrNo.length !== 10 || trainNo.length !== 5))
              }
            >
              {activeStep === steps.length - 2 ? 'Compile Email' : 'Next'}
            </Button>
          )
        )}
      </Box>
    </Paper>
  );
}

export default TdrForm;