import React, { useState } from 'react';
import { Box, Typography, Card, CardContent, Grid, TextField, Button, MenuItem, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Divider, FormControlLabel, Checkbox, CircularProgress } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { experiencesAPI } from '../api';

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Economics', 'Accounts', 'Computer Science', 'Commerce'];

export default function ExperiencePage() {
  const qc = useQueryClient();
  const [form, setForm] = useState({ institutionName: '', designation: '', subject: '', fromYear: '', toYear: '', currentlyWorking: false, description: '' });
  const { data: experiences = [], isLoading } = useQuery({ queryKey: ['experiences'], queryFn: () => experiencesAPI.getAll().then(r => r.data) });
  const addMutation = useMutation({
    mutationFn: (d: any) => experiencesAPI.add(d),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['experiences'] }); setForm({ institutionName: '', designation: '', subject: '', fromYear: '', toYear: '', currentlyWorking: false, description: '' }); },
  });
  const deleteMutation = useMutation({ mutationFn: (id: number) => experiencesAPI.delete(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['experiences'] }) });

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Work Experience</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Add Experience</Typography>
              <TextField label="Institution Name" fullWidth value={form.institutionName} onChange={e => setForm({ ...form, institutionName: e.target.value })} sx={{ mb: 2 }} />
              <TextField label="Designation" fullWidth value={form.designation} onChange={e => setForm({ ...form, designation: e.target.value })} sx={{ mb: 2 }} />
              <TextField select label="Subject Taught" fullWidth value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} sx={{ mb: 2 }}>
                {SUBJECTS.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </TextField>
              <Grid container spacing={2} sx={{ mb: 1 }}>
                <Grid item xs={6}><TextField label="From Year" type="number" fullWidth value={form.fromYear} onChange={e => setForm({ ...form, fromYear: e.target.value })} /></Grid>
                <Grid item xs={6}><TextField label="To Year" type="number" fullWidth value={form.toYear} onChange={e => setForm({ ...form, toYear: e.target.value })} disabled={form.currentlyWorking} /></Grid>
              </Grid>
              <FormControlLabel control={<Checkbox checked={form.currentlyWorking} onChange={e => setForm({ ...form, currentlyWorking: e.target.checked })} />} label="Currently Working Here" sx={{ mb: 1 }} />
              <TextField label="Description" fullWidth multiline rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} sx={{ mb: 2 }} />
              <Button variant="contained" fullWidth startIcon={<AddIcon />} disabled={!form.institutionName || addMutation.isPending}
                onClick={() => addMutation.mutate({ ...form, fromYear: parseInt(form.fromYear), toYear: form.currentlyWorking ? null : parseInt(form.toYear) })}>
                {addMutation.isPending ? <CircularProgress size={22} color="inherit" /> : 'Add Experience'}
              </Button>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>My Experience</Typography>
              {isLoading ? <CircularProgress /> : (
                <List>
                  {(experiences as any[]).map((exp: any, i: number) => (
                    <React.Fragment key={exp.id}>
                      {i > 0 && <Divider />}
                      <ListItem>
                        <ListItemText
                          primary={<Typography fontWeight={600}>{exp.designation} at {exp.institutionName}</Typography>}
                          secondary={`${exp.subject} • ${exp.fromYear} – ${exp.currentlyWorking ? 'Present' : exp.toYear}`}
                        />
                        <ListItemSecondaryAction>
                          <IconButton edge="end" color="error" onClick={() => deleteMutation.mutate(exp.id)}><DeleteIcon /></IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    </React.Fragment>
                  ))}
                  {experiences.length === 0 && <Typography color="text.secondary" sx={{ py: 2 }}>No experience added yet.</Typography>}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
