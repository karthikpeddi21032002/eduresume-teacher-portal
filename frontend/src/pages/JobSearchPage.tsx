import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Grid, TextField, MenuItem, Button, Chip, Slider, InputAdornment, CircularProgress, Divider, IconButton, Tooltip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkIcon from '@mui/icons-material/Work';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { jobsAPI, applicationsAPI, savedJobsAPI } from '../api';

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Economics', 'Accounts', 'Computer Science', 'Commerce', 'History', 'Geography', 'Physical Education', 'Science', 'Social Studies'];
const EMP_TYPES = ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'VISITING'];

export default function JobSearchPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [filters, setFilters] = useState({ keyword: '', city: '', subject: '', employmentType: '', minSalary: 0, maxSalary: 200000 });
  const [applied, setApplied] = useState(false);

  const { data: jobs = [], isLoading, refetch } = useQuery({
    queryKey: ['jobs-search', applied],
    queryFn: () => jobsAPI.search(applied ? filters : {}).then(r => r.data),
  });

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

  const appliedJobIds = new Set((myApplications as any[]).map((a: any) => a.jobId));
  const savedJobIds = new Set((savedJobs as any[]).map((s: any) => s.jobId));

  const handleSearch = () => { setApplied(true); refetch(); };

  const formatSalary = (v: number) => v >= 100000 ? `${(v / 100000).toFixed(1)}L` : `${(v / 1000).toFixed(0)}K`;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1 }}>Search Jobs</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Find teaching opportunities across India</Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <TextField fullWidth label="Keywords" placeholder="School name, role..." value={filters.keyword} onChange={e => setFilters({ ...filters, keyword: e.target.value })}
                InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField fullWidth label="City" placeholder="Delhi, Mumbai..." value={filters.city} onChange={e => setFilters({ ...filters, city: e.target.value })}
                InputProps={{ startAdornment: <InputAdornment position="start"><LocationOnIcon /></InputAdornment> }} />
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField select fullWidth label="Subject" value={filters.subject} onChange={e => setFilters({ ...filters, subject: e.target.value })}>
                <MenuItem value="">All Subjects</MenuItem>
                {SUBJECTS.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} md={2}>
              <TextField select fullWidth label="Employment Type" value={filters.employmentType} onChange={e => setFilters({ ...filters, employmentType: e.target.value })}>
                <MenuItem value="">All Types</MenuItem>
                {EMP_TYPES.map(t => <MenuItem key={t} value={t}>{t.replace('_', ' ')}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} md={2}>
              <Typography variant="caption" color="text.secondary" gutterBottom>
                Salary: ₹{formatSalary(filters.minSalary)} – ₹{formatSalary(filters.maxSalary)}
              </Typography>
              <Slider min={0} max={200000} step={5000} value={[filters.minSalary, filters.maxSalary]}
                onChange={(_, v) => { const [mn, mx] = v as number[]; setFilters({ ...filters, minSalary: mn, maxSalary: mx }); }} />
            </Grid>
            <Grid item xs={12} md={1}>
              <Button variant="contained" fullWidth size="large" onClick={handleSearch} startIcon={<SearchIcon />}>Search</Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {isLoading ? (
        <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{jobs.length} job{jobs.length !== 1 ? 's' : ''} found</Typography>
          <Grid container spacing={2}>
            {(jobs as any[]).map((job: any) => {
              const isApplied = appliedJobIds.has(job.id);
              const isSaved = savedJobIds.has(job.id);
              return (
                <Grid item xs={12} md={6} lg={4} key={job.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', '&:hover': { boxShadow: 4 }, transition: 'box-shadow 0.2s' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                        <Box flexGrow={1}>
                          <Typography variant="h6" fontWeight={600} sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                            onClick={() => navigate(`/jobs/${job.id}`)}>
                            {job.title}
                          </Typography>
                          <Typography color="text.secondary" variant="body2">{job.institutionName}</Typography>
                        </Box>
                        <Tooltip title={isSaved ? 'Remove from saved' : 'Save job'}>
                          <IconButton size="small" color={isSaved ? 'primary' : 'default'}
                            onClick={() => isSaved ? unsaveMutation.mutate(job.id) : saveMutation.mutate(job.id)}>
                            {isSaved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                          </IconButton>
                        </Tooltip>
                      </Box>
                      <Divider sx={{ my: 1.5 }} />
                      <Box display="flex" flexWrap="wrap" gap={1} mb={1.5}>
                        <Chip icon={<LocationOnIcon />} label={`${job.city}, ${job.state}`} size="small" variant="outlined" />
                        <Chip icon={<WorkIcon />} label={job.employmentType?.replace('_', ' ')} size="small" variant="outlined" />
                        {job.subject && <Chip label={job.subject} size="small" color="primary" variant="outlined" />}
                      </Box>
                      {(job.minSalary || job.maxSalary) && (
                        <Box display="flex" alignItems="center" gap={0.5} mb={1}>
                          <CurrencyRupeeIcon fontSize="small" color="action" />
                          <Typography variant="body2" color="text.secondary">
                            {job.minSalary ? `₹${(job.minSalary / 1000).toFixed(0)}K` : ''}{job.minSalary && job.maxSalary ? ' – ' : ''}{job.maxSalary ? `₹${(job.maxSalary / 1000).toFixed(0)}K` : ''} / month
                          </Typography>
                        </Box>
                      )}
                      {job.experience && <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{job.experience} yrs exp required</Typography>}
                      {job.description && (
                        <Typography variant="body2" color="text.secondary" sx={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {job.description}
                        </Typography>
                      )}
                    </CardContent>
                    <Box sx={{ p: 2, pt: 0, display: 'flex', gap: 1 }}>
                      {isApplied ? (
                        <Chip label="Applied" color="success" sx={{ flexGrow: 1 }} />
                      ) : (
                        <Button variant="contained" size="small" sx={{ flexGrow: 1 }}
                          disabled={applyMutation.isPending}
                          onClick={() => applyMutation.mutate(job.id)}>
                          Apply Now
                        </Button>
                      )}
                      <Button variant="outlined" size="small" onClick={() => navigate(`/jobs/${job.id}`)}>Details</Button>
                    </Box>
                  </Card>
                </Grid>
              );
            })}
            {jobs.length === 0 && (
              <Grid item xs={12}>
                <Box textAlign="center" py={8}>
                  <SearchIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary">No jobs found</Typography>
                  <Typography color="text.secondary">Try adjusting your search filters</Typography>
                </Box>
              </Grid>
            )}
          </Grid>
        </>
      )}
    </Box>
  );
}
