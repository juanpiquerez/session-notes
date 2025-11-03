import { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import type { SessionNote } from '../types/index';

interface NoteFormProps {
  addNote: (note: Omit<SessionNote, 'id' | 'sessionDate'>) => void;
}

export const NoteForm = ({ addNote }: NoteFormProps) => {
  const [clientName, setClientName] = useState('');
  const [notes, setNotes] = useState('');
  const [duration, setDuration] = useState(60);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (clientName && notes && duration) {
      addNote({
        clientName,
        notes,
        duration,
      });
      setClientName('');
      setNotes('');
      setDuration(60);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
      <TextField
        label="Client Name"
        value={clientName}
        onChange={(e) => setClientName(e.target.value)}
        fullWidth
        required
        sx={{ mb: 2 }}
      />
      <TextField
        label="Quick Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        fullWidth
        required
        multiline
        rows={4}
        inputProps={{ maxLength: 500 }}
        sx={{ mb: 2 }}
      />
      <TextField
        label="Session Duration (minutes)"
        type="number"
        value={duration}
        onChange={(e) => setDuration(parseInt(e.target.value, 10))}
        fullWidth
        required
        sx={{ mb: 2 }}
      />
      <Button type="submit" variant="contained" color="primary">
        Add Note
      </Button>
    </Box>
  );
};