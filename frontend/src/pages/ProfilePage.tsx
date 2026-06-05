import React, { useEffect, useState } from 'react';
import { Box, Typography, Card, CardContent, TextField, Button, Grid, LinearProgress, Alert, Snackbar, CircularProgress } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { profileAPI } from '../api';

export default function ProfilePage() {
  const qc = useQueryClient();
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({ currentCity: '', currentState: '', expectedSalary: '', totalExperience: '', profileSummary: '' });

  const { data: profile, isLoading } = useQuery({ queryKey: ['profile'], queryFn: () => profileAPI.get().then(r => r.data) });

  useEffect(() => {
    if (profile) {
      setForm({
        currentCity: profile.currentCity || '', currentState: profile.currentState || '',
        expectedSalary: profile.expectedSalary || '', totalExperience: profile.totalExperience || '',
        profileSummary: profile.profileSummary || '',
      });
    }
  }, [profile]);

  const mutation = useMutation({
    mutationFn: (data: any) => profileAPI.update(data),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['profile'] }); setSuccess(true); },
  });

  const resumeMutation = useMutation({
    mutationFn: (file: File) => profileAPI.uploadResume(file),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['profile'] }); setSuccess(true); },
  });

  const handleChange = (f: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [f]: e.target.value });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) resumeMutation.mutate(file);
  };

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>My Profile</Typography>
      {profile && (
        <Card sx={{ mb: 3, p: 1 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography fontWeight={600}>Profile Completion</Typography>
              <Typography color="primary" fontWeight={700}>{profile.completionPercentage}%</Typography>
            </Box>
            <LinearProgress variant="determinate" value={profile.completionPercentage || 0} sx={{ height: 10, borderRadius: 5 }} />
          </CardContent>
        </Card>
      )}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" sx={{ mb: 2 }}>Personal Information</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField label="First Name" fullWidth value={profile?.firstName || ''} disabled />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Last Name" fullWidth value={profile?.lastName || ''} disabled />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Email" fullWidth value={profile?.email || ''} disabled />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Mobile" fullWidth value={profile?.mobile || ''} disabled />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Current City" fullWidth value={form.currentCity} onChange={handleChange('currentCity')} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Current State" fullWidth value={form.currentState} onChange={handleChange('currentState')} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Expected Salary (₹)" type="number" fullWidth value={form.expectedSalary} onChange={handleChange('expectedSalary')} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Total Experience (years)" type="number" fullWidth value={form.totalExperience} onChange={handleChange('totalExperience')} />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Profile Summary" fullWidth multiline rows={4} value={form.profileSummary} onChange={handleChange('profileSummary')} placeholder="Write a brief summary about yourself, your teaching style, and expertise..." />
                </Grid>
                <Grid item xs={12}>
                  <Button variant="contained" size="large" onClick={() => mutation.mutate(form)} disabled={mutation.isPending}>
                    {mutation.isPending ? <CircularProgress size={22} color="inherit" /> : 'Save Profile'}
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Resume</Typography>
              {profile?.resumeUrl && (
                <Alert severity="success" sx={{ mb: 2 }}>Resume uploaded ✓</Alert>
              )}
              <Box sx={{ border: '2px dashed', borderColor: 'primary.main', borderRadius: 2, p: 3, textAlign: 'center' }}>
                <CloudUploadIcon sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Upload PDF, DOC, or DOCX</Typography>
                <Button variant="outlined" component="label" disabled={resumeMutation.isPending}>
                  {resumeMutation.isPending ? 'Uploading...' : 'Choose File'}
                  <input type="file" hidden accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Snackbar open={success} autoHideDuration={3000} onClose={() => setSuccess(false)} message="Saved successfully!" />
    </Box>
  );
}
