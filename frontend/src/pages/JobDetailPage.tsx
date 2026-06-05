import React from 'react';
import { Box, Typography, Card, CardContent, Button, Chip, Grid, Divider, CircularProgress, Alert, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { jobsAPI, applicationsAPI, savedJobsAPI } from '../api';

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data: job, isLoading, error } = useQuery({ queryKey: ['job', id], queryFn: () => jobsAPI.getById(Number(id)).then(r => r.data) });
  const { data: myApplications = [] } = useQuery({ queryKey: ['applications'], queryFn: () => applicationsAPI.getAll().then(r => r.data) });
  const { data: savedJobs = [] } = useQuery({ queryKey: ['saved-jobs'], queryFn: () => savedJobsAPI.getAll().then(r => r.data) });

  const applyMutation = useMutation({
    mutationFn: (jobId: number) => applicationsAPI.apply(jobId),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['applications'] }); qc.invalidateQueries({ queryKey: ['dashboard'] }); },
  });

  const saveMutation = useMutation({
    mutationFn: (jobId: number) => savedJobsAPI.save(jobId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['saved-jobs'] }),
  });

  const unsaveMutation = useMutation({
    mutationFn: (jobId: number) => savedJobsAPI.remove(jobId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['saved-jobs'] }),
  });

  const isApplied = (myApplications as any[]).some((a: any) => a.jobId === Number(id));
  const isSaved = (savedJobs as any[]).some((s: any) => s.jobId === Number(id));

  if (isLoading) return <Box display="flex" justifyContent="center" py={8}><CircularProgress /></Box>;
  if (error || !job) return <Alert severity="error">Job not found or unable to load.</Alert>;

  const j = job as any;

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <IconButton onClick={() => navigate(-1)}><ArrowBackIcon /></IconButton>
        <Typography variant="h5" fontWeight={600}>Job Details</Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                <Box>
                  <Typography variant="h5" fontWeight={700}>{j.title}</Typography>
                  <Typography variant="h6" color="text.secondary">{j.institutionName}</Typography>
                </Box>
                <IconButton color={isSaved ? 'primary' : 'default'} onClick={() => isSaved ? unsaveMutation.mutate(j.id) : saveMutation.mutate(j.id)}>
                  {isSaved ? <BookmarkIcon fontSize="large" /> : <BookmarkBorderIcon fontSize="large" />}
                </IconButton>
              </Box>

              <Box display="flex" flexWrap="wrap" gap={1.5} mb={3}>
                <Chip icon={<LocationOnIcon />} label={`${j.city}, ${j.state}`} variant="outlined" />
                <Chip icon={<WorkIcon />} label={j.employmentType?.replace('_', ' ')} variant="outlined" />
                {j.subject && <Chip icon={<SchoolIcon />} label={j.subject} color="primary" variant="outlined" />}
                <Chip label={j.status} color={j.status === 'ACTIVE' ? 'success' : 'default'} size="small" />
              </Box>

              {(j.minSalary || j.maxSalary) && (
                <Box display="flex" alignItems="center" gap={0.5} mb={2}>
                  <CurrencyRupeeIcon color="success" />
                  <Typography variant="h6" color="success.main" fontWeight={600}>
                    {j.minSalary ? `₹${(j.minSalary / 1000).toFixed(0)}K` : ''}{j.minSalary && j.maxSalary ? ' – ' : ''}{j.maxSalary ? `₹${(j.maxSalary / 1000).toFixed(0)}K` : ''} / month
                  </Typography>
                </Box>
              )}

              <Divider sx={{ my: 2 }} />

              {j.description && (
                <>
                  <Typography variant="h6" fontWeight={600} gutterBottom>Job Description</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ whiteSpace: 'pre-wrap', mb: 3 }}>{j.description}</Typography>
                </>
              )}

              {j.requirements && (
                <>
                  <Typography variant="h6" fontWeight={600} gutterBottom>Requirements</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ whiteSpace: 'pre-wrap', mb: 3 }}>{j.requirements}</Typography>
                </>
              )}

              {j.experience !== undefined && j.experience !== null && (
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <WorkIcon fontSize="small" color="action" />
                  <Typography variant="body2"><strong>Experience Required:</strong> {j.experience} year{j.experience !== 1 ? 's' : ''}</Typography>
                </Box>
              )}

              {j.vacancies && (
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <SchoolIcon fontSize="small" color="action" />
                  <Typography variant="body2"><strong>Vacancies:</strong> {j.vacancies}</Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ position: 'sticky', top: 80 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>Apply for this Job</Typography>
              {isApplied ? (
                <Box textAlign="center" py={2}>
                  <CheckCircleIcon color="success" sx={{ fontSize: 48, mb: 1 }} />
                  <Typography variant="body1" fontWeight={600} color="success.main">Application Submitted!</Typography>
                  <Typography variant="body2" color="text.secondary" mt={1}>You have already applied for this position. Track your application status.</Typography>
                  <Button variant="outlined" fullWidth sx={{ mt: 2 }} onClick={() => navigate('/applications')}>View My Applications</Button>
                </Box>
              ) : (
                <>
                  <Typography variant="body2" color="text.secondary" mb={2}>
                    Click to apply for this position. The institution will review your profile and contact you.
                  </Typography>
                  <Button variant="contained" fullWidth size="large" disabled={applyMutation.isPending}
                    onClick={() => applyMutation.mutate(j.id)}>
                    {applyMutation.isPending ? <CircularProgress size={22} color="inherit" /> : 'Apply Now'}
                  </Button>
                  {applyMutation.isSuccess && <Alert severity="success" sx={{ mt: 2 }}>Applied successfully!</Alert>}
                  {applyMutation.isError && <Alert severity="error" sx={{ mt: 2 }}>Failed to apply. Please try again.</Alert>}
                </>
              )}

              <Divider sx={{ my: 2 }} />

              <Button variant="outlined" fullWidth startIcon={isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                onClick={() => isSaved ? unsaveMutation.mutate(j.id) : saveMutation.mutate(j.id)}>
                {isSaved ? 'Saved' : 'Save Job'}
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
