import React, { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Chip, Button, CircularProgress, Alert } from '@mui/material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subjectsAPI } from '../api';

const ALL_SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Economics', 'Accounts', 'Computer Science', 'Commerce', 'History', 'Geography', 'Physical Education', 'Science', 'Social Studies'];

export default function SubjectsPage() {
  const qc = useQueryClient();
  const [selected, setSelected] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);

  const { data: subjects = [], isLoading } = useQuery({ queryKey: ['subjects'], queryFn: () => subjectsAPI.getAll().then(r => r.data) });

  useEffect(() => { if (subjects.length > 0) setSelected(subjects as string[]); }, [subjects]);

  const mutation = useMutation({
    mutationFn: (s: string[]) => subjectsAPI.update(s),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['subjects'] }); setSuccess(true); setTimeout(() => setSuccess(false), 3000); },
  });

  const toggle = (subject: string) => setSelected(prev => prev.includes(subject) ? prev.filter(s => s !== subject) : [...prev, subject]);

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 1 }}>Subject Expertise</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>Select all subjects you can teach</Typography>
      {success && <Alert severity="success" sx={{ mb: 2 }}>Subjects saved successfully!</Alert>}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 4 }}>
            {ALL_SUBJECTS.map(subject => (
              <Chip
                key={subject}
                label={subject}
                onClick={() => toggle(subject)}
                color={selected.includes(subject) ? 'primary' : 'default'}
                variant={selected.includes(subject) ? 'filled' : 'outlined'}
                sx={{ cursor: 'pointer', fontSize: 14, py: 2.5, px: 0.5, fontWeight: selected.includes(subject) ? 600 : 400 }}
              />
            ))}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button variant="contained" size="large" disabled={mutation.isPending} onClick={() => mutation.mutate(selected)}>
              {mutation.isPending ? <CircularProgress size={22} color="inherit" /> : `Save ${selected.length} Subject${selected.length !== 1 ? 's' : ''}`}
            </Button>
            {isLoading && <CircularProgress size={24} />}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
