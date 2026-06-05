import React from 'react';
import { Box, Typography, Card, CardContent, Grid, Button, Chip, CircularProgress, Divider, IconButton, Tooltip } from '@mui/material';
import BookmarkRemoveIcon from '@mui/icons-material/BookmarkRemove';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { savedJobsAPI, applicationsAPI } from '../api';

export default function SavedJobsPage() {
  const qc = useQueryClient();
  const navigate = useNavigate();

  const { data: savedJobs = [], isLoading } = useQuery({ queryKey: ['saved-jobs'], queryFn: () => savedJobsAPI.getAll().then(r => r.data) });
  const { data: myApplications = [] } = useQuery({ queryKey: ['applications'], queryFn: () => applicationsAPI.getAll().then(r => r.data) });

  const unsaveMutation = useMutation({
    mutationFn: (jobId: number) => savedJobsAPI.remove(jobId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['saved-jobs'] }),
  });

  const applyMutation = useMutation({
    mutationFn: (jobId: number) => applicationsAPI.apply(jobId),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['applications'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); },
  });

  const appliedJobIds = new Set((myApplications as any[]).map((a: any) => a.jobId));

  if (isLoading) return <Box display="flex" justifyContent="center" py={8}><CircularProgress /></Box>;

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={1} mb={1}>
        <BookmarkIcon color="primary" />
        <Typography variant="h4">Saved Jobs</Typography>
      </Box>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {(savedJobs as any[]).length} saved job{(savedJobs as any[]).length !== 1 ? 's' : ''}
      </Typography>

      {(savedJobs as any[]).length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 8 }}>
            <BookmarkIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">No saved jobs</Typography>
            <Typography color="text.secondary" mb={3}>Bookmark jobs you're interested in and apply later</Typography>
            <Button variant="contained" onClick={() => navigate('/jobs')}>Search Jobs</Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {(savedJobs as any[]).map((saved: any) => {
            const isApplied = appliedJobIds.has(saved.jobId);
            return (
              <Grid item xs={12} md={6} lg={4} key={saved.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', '&:hover': { boxShadow: 4 }, transition: 'box-shadow 0.2s' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                      <Box flexGrow={1}>
                        <Typography variant="h6" fontWeight={600} sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                          onClick={() => navigate(`/jobs/${saved.jobId}`)}>
                          {saved.jobTitle}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">{saved.institutionName}</Typography>
                      </Box>
                      <Tooltip title="Remove from saved">
                        <IconButton size="small" color="error" onClick={() => unsaveMutation.mutate(saved.id)}>
                          <BookmarkRemoveIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <Divider sx={{ my: 1.5 }} />

                    <Box display="flex" flexWrap="wrap" gap={1} mb={1.5}>
                      {saved.city && <Chip icon={<LocationOnIcon />} label={saved.city} size="small" variant="outlined" />}
                      {saved.employmentType && <Chip icon={<WorkIcon />} label={saved.employmentType.replace('_', ' ')} size="small" variant="outlined" />}
                      {saved.subject && <Chip icon={<SchoolIcon />} label={saved.subject} size="small" color="primary" variant="outlined" />}
                    </Box>

                    {(saved.minSalary || saved.maxSalary) && (
                      <Box display="flex" alignItems="center" gap={0.5}>
                        <CurrencyRupeeIcon fontSize="small" color="action" />
                        <Typography variant="body2" color="text.secondary">
                          {saved.minSalary ? `₹${(saved.minSalary / 1000).toFixed(0)}K` : ''}{saved.minSalary && saved.maxSalary ? ' – ' : ''}{saved.maxSalary ? `₹${(saved.maxSalary / 1000).toFixed(0)}K` : ''} / month
                        </Typography>
                      </Box>
                    )}

                    <Typography variant="caption" color="text.disabled" display="block" mt={1}>
                      Saved on {new Date(saved.savedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </Typography>
                  </CardContent>

                  <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
                    {isApplied ? (
                      <Chip label="✓ Applied" color="success" sx={{ flexGrow: 1 }} />
                    ) : (
                      <Button variant="contained" size="small" sx={{ flexGrow: 1 }}
                        disabled={applyMutation.isPending}
                        onClick={() => applyMutation.mutate(saved.jobId)}>
                        Apply Now
                      </Button>
                    )}
                    <Button variant="outlined" size="small" onClick={() => navigate(`/jobs/${saved.jobId}`)}>View</Button>
                  </Box>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}
