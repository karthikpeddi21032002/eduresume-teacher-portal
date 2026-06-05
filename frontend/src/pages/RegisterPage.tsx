import React, { useState } from 'react';
import { Box, Card, CardContent, TextField, Button, Typography, Link, Alert, CircularProgress, ToggleButton, ToggleButtonGroup } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { authAPI } from '../api';

export default function RegisterPage() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', mobile: '', password: '', confirmPassword: '' });
  const [role, setRole] = useState('TEACHER');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    setLoading(true);
    try {
      await authAPI.register({ ...form, role });
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally { setLoading(false); }
  };
  const handleChange = (f: string) => (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [f]: e.target.value });

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'primary.main', p: 2 }}>
      <Card sx={{ maxWidth: 480, width: '100%', borderRadius: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <SchoolIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
            <Typography variant="h5" fontWeight={700}>Join EduRecruit</Typography>
            <Typography variant="body2" color="text.secondary">Create your Teacher/Staff account</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <ToggleButtonGroup value={role} exclusive onChange={(_, v) => v && setRole(v)} size="small">
              <ToggleButton value="TEACHER">👩‍🏫 Teacher</ToggleButton>
              <ToggleButton value="STAFF">🏫 Staff</ToggleButton>
            </ToggleButtonGroup>
          </Box>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Box component="form" onSubmit={handleSubmit}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
              <TextField label="First Name" required value={form.firstName} onChange={handleChange('firstName')} />
              <TextField label="Last Name" required value={form.lastName} onChange={handleChange('lastName')} />
            </Box>
            <TextField label="Email" type="email" fullWidth required value={form.email} onChange={handleChange('email')} sx={{ mb: 2 }} />
            <TextField label="Mobile" fullWidth value={form.mobile} onChange={handleChange('mobile')} sx={{ mb: 2 }} />
            <TextField label="Password" type="password" fullWidth required value={form.password} onChange={handleChange('password')} sx={{ mb: 2 }} />
            <TextField label="Confirm Password" type="password" fullWidth required value={form.confirmPassword} onChange={handleChange('confirmPassword')} sx={{ mb: 3 }} />
            <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
            </Button>
          </Box>
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Typography variant="body2">Already have an account? <Link component={RouterLink} to="/login" fontWeight={600}>Sign in</Link></Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
