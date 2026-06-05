import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Grid, TextField, MenuItem, Button, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Divider, CircularProgress } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { qualificationsAPI } from '../api';

const QUALIFICATIONS = ['B.Ed', 'M.Ed', 'BSc', 'MSc', 'BA', 'MA', 'MTech', 'BTech', 'PhD', 'NET', 'SET', 'Diploma'];

export default function QualificationsPage() {
  const qc = useQueryClient();
  const [form, setForm] = useState({ qualificationName: '', institutionName: '', passingYear: '', percentage: '' });
  const { data: qualifications = [], isLoading } = useQuery({ queryKey: ['qualifications'], queryFn: () => qualificationsAPI.getAll().then(r => r.data) });
  const addMutation = useMutation({ mutationFn: (d: any) => qualificationsAPI.add(d), onSuccess: () => { qc.invalidateQueries({ queryKey: ['qualifications'] }); setForm({ qualificationName: '', institutionName: '', passingYear: '', percentage: '' }); } });
  const deleteMutation = useMutation({ mutationFn: (id: number) => qualificationsAPI.delete(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['qualifications'] }) });

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Qualifications</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Add Qualification</Typography>
              <TextField select label="Qualification" fullWidth value={form.qualificationName} onChange={e => setForm({ ...form, qualificationName: e.target.value })} sx={{ mb: 2 }}>
                {QUALIFICATIONS.map(q => <MenuItem key={q} value={q}>{q}</MenuItem>)}
              </TextField>
              <TextField label="Institution Name" fullWidth value={form.institutionName} onChange={e => setForm({ ...form, institutionName: e.target.value })} sx={{ mb: 2 }} />
              <TextField label="Passing Year" type="number" fullWidth value={form.passingYear} onChange={e => setForm({ ...form, passingYear: e.target.value })} sx={{ mb: 2 }} />
              <TextField label="Percentage / CGPA" type="number" fullWidth value={form.percentage} onChange={e => setForm({ ...form, percentage: e.target.value })} sx={{ mb: 2 }} />
              <Button variant="contained" fullWidth startIcon={<AddIcon />} disabled={!form.qualificationName || addMutation.isPending}
                onClick={() => addMutation.mutate({ ...form, passingYear: parseInt(form.passingYear), percentage: parseFloat(form.percentage) })}>
                {addMutation.isPending ? <CircularProgress size={22} color="inherit" /> : 'Add Qualification'}
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>My Qualifications</Typography>
              {isLoading ? <CircularProgress /> : (
                <List>
                  {(qualifications as any[]).map((q: any, i: number) => (
                    <React.Fragment key={q.id}>
                      {i > 0 && <Divider />}
                      <ListItem>
                        <ListItemText primary={<Typography fontWeight={600}>{q.qualificationName}</Typography>} secondary={`${q.institutionName} • ${q.passingYear} • ${q.percentage}%`} />
                        <ListItemSecondaryAction>
                          <IconButton edge="end" color="error" onClick={() => deleteMutation.mutate(q.id)}><DeleteIcon /></IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    </React.Fragment>
                  ))}
                  {qualifications.length === 0 && <Typography color="text.secondary" sx={{ py: 2 }}>No qualifications added yet.</Typography>}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
