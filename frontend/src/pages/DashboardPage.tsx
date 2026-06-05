import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Button, CircularProgress, LinearProgress, Chip, Paper, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import StarIcon from '@mui/icons-material/Star';
import EventIcon from '@mui/icons-material/Event';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import SearchIcon from '@mui/icons-material/Search';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { dashboardAPI, applicationsAPI } from '../api';

const STATUS_COLORS: Record<string, any> = { APPLIED: 'primary', SHORTLISTED: 'warning', INTERVIEW_SCHEDULED: 'info', SELECTED: 'success', REJECTED: 'error' };

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);
  const { data: stats, isLoading } = useQuery({ queryKey: ['dashboard'], queryFn: () => dashboardAPI.getStats().then(r => r.data) });
  const { data: applications = [] } = useQuery({ queryKey: ['applications'], queryFn: () => applicationsAPI.getAll().then(r => r.data) });

  const statCards = [
    { label: 'Total Applications', value: stats?.totalApplications ?? 0, icon: <AssignmentIcon />, color: '#1565c0' },
    { label: 'Shortlisted', value: stats?.shortlisted ?? 0, icon: <StarIcon />, color: '#f57c00' },
    { label: 'Interviews', value: stats?.interviews ?? 0, icon: <EventIcon />, color: '#7b1fa2' },
    { label: 'Offers Received', value: stats?.offers ?? 0, icon: <CheckCircleIcon />, color: '#2e7d32' },
    { label: 'Saved Jobs', value: stats?.savedJobs ?? 0, icon: <BookmarkIcon />, color: '#c62828' },
  ];

  if (isLoading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;

  const completionPct = 65; // Would come from profile API

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4">Welcome back, {user?.name?.split(' ')[0]}! 👋</Typography>
          <Typography color="text.secondary">Find your perfect teaching opportunity</Typography>
        </Box>
        <Button variant="contained" startIcon={<SearchIcon />} onClick={() => navigate('/jobs')} size="large">Search Jobs</Button>
      </Box>

      {!stats?.profileCompleted && (
        <Card sx={{ mb: 3, border: '1px solid', borderColor: 'warning.main', bgcolor: 'warning.50' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography fontWeight={600}>Complete Your Profile to Apply to Jobs</Typography>
              <Button size="small" variant="contained" color="warning" onClick={() => navigate('/profile')}>Complete Profile</Button>
            </Box>
            <LinearProgress variant="determinate" value={completionPct} color="warning" sx={{ height: 8, borderRadius: 4 }} />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>{completionPct}% complete — Add qualifications, experience and subjects to boost your profile</Typography>
          </CardContent>
        </Card>
      )}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card) => (
          <Grid item xs={12} sm={6} md={2.4} key={card.label}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h4" fontWeight={700} color={card.color}>{card.value}</Typography>
                    <Typography variant="body2" color="text.secondary" fontSize={12}>{card.label}</Typography>
                  </Box>
                  <Box sx={{ color: card.color, opacity: 0.7 }}>{card.icon}</Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Recent Applications</Typography>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Job Title</TableCell><TableCell>Institution</TableCell><TableCell>Applied</TableCell><TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(applications as any[]).slice(0, 5).map((app: any) => (
              <TableRow key={app.id}>
                <TableCell sx={{ fontWeight: 600 }}>{app.jobTitle}</TableCell>
                <TableCell>{app.institutionName}</TableCell>
                <TableCell>{app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : '-'}</TableCell>
                <TableCell><Chip label={app.status?.replace(/_/g, ' ')} size="small" color={STATUS_COLORS[app.status] || 'default'} /></TableCell>
              </TableRow>
            ))}
            {applications.length === 0 && <TableRow><TableCell colSpan={4} align="center" sx={{ color: 'text.secondary' }}>No applications yet. <Button size="small" onClick={() => navigate('/jobs')}>Search Jobs</Button></TableCell></TableRow>}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
