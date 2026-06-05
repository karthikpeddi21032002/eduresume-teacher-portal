import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Chip, Button, CircularProgress, Tabs, Tab, Grid, Alert, Divider } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import EventIcon from '@mui/icons-material/Event';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { applicationsAPI } from '../api';

const STATUS_OPTIONS = ['ALL', 'APPLIED', 'SHORTLISTED', 'INTERVIEW_SCHEDULED', 'INTERVIEW_COMPLETED', 'SELECTED', 'REJECTED'];
const STATUS_COLORS: Record<string, any> = {
  APPLIED: 'default', SHORTLISTED: 'info', INTERVIEW_SCHEDULED: 'warning',
  INTERVIEW_COMPLETED: 'primary', SELECTED: 'success', REJECTED: 'error',
};

export default function ApplicationsPage() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);

  const { data: applications = [], isLoading } = useQuery({ queryKey: ['applications'], queryFn: () => applicationsAPI.getAll().then(r => r.data) });

  const withdrawMutation = useMutation({
    mutationFn: (id: number) => applicationsAPI.withdraw(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['applications'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); },
  });

  const selectedStatus = STATUS_OPTIONS[tab];
  const filtered = selectedStatus === 'ALL' ? (applications as any[]) : (applications as any[]).filter((a: any) => a.status === selectedStatus);

  const countFor = (status: string) => status === 'ALL' ? (applications as any[]).length : (applications as any[]).filter((a: any) => a.status === status).length;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1 }}>My Applications</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Track the status of your job applications</Typography>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto" sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}>
        {STATUS_OPTIONS.map((s, i) => (
          <Tab key={s} label={
            <Box display="flex" alignItems="center" gap={0.5}>
              {s.replace('_', ' ')}
              <Chip label={countFor(s)} size="small" sx={{ height: 18, fontSize: 11 }} />
            </Box>
          } />
        ))}
      </Tabs>

      {isLoading ? (
        <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <WorkIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">No applications found</Typography>
            <Typography color="text.secondary" mb={2}>
              {tab === 0 ? "You haven't applied to any jobs yet." : `No applications with status "${selectedStatus.replace('_', ' ')}".`}
            </Typography>
            {tab === 0 && <Button variant="contained" onClick={() => navigate('/jobs')}>Search Jobs</Button>}
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {filtered.map((app: any) => (
            <Grid item xs={12} key={app.id}>
              <Card sx={{ '&:hover': { boxShadow: 3 }, transition: 'box-shadow 0.2s' }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={1}>
                    <Box flexGrow={1}>
                      <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                        <Typography variant="h6" fontWeight={600}>{app.jobTitle}</Typography>
                        <Chip label={app.status.replace('_', ' ')} color={STATUS_COLORS[app.status] || 'default'} size="small" />
                      </Box>
                      <Typography variant="body2" color="text.secondary" fontWeight={500}>{app.institutionName}</Typography>
                    </Box>
                    <Box display="flex" gap={1} alignItems="center">
                      {app.status === 'APPLIED' && (
                        <Button variant="outlined" color="error" size="small"
                          disabled={withdrawMutation.isPending}
                          onClick={() => { if (window.confirm('Withdraw this application?')) withdrawMutation.mutate(app.id); }}>
                          Withdraw
                        </Button>
                      )}
                      {app.status === 'SELECTED' && (
                        <Chip label="🎉 Congratulations!" color="success" variant="outlined" />
                      )}
                    </Box>
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  <Box display="flex" flexWrap="wrap" gap={2}>
                    {app.city && (
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <LocationOnIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">{app.city}</Typography>
                      </Box>
                    )}
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <EventIcon fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Applied: {new Date(app.appliedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </Typography>
                    </Box>
                    {app.interviewDate && (
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <EventIcon fontSize="small" color="warning" />
                        <Typography variant="body2" color="warning.main" fontWeight={500}>
                          Interview: {new Date(app.interviewDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {app.notes && (
                    <Alert severity="info" sx={{ mt: 1.5, py: 0.5 }}>
                      <Typography variant="body2"><strong>Message from institution:</strong> {app.notes}</Typography>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
