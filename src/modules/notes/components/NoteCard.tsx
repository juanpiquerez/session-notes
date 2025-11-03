import { Card, CardContent, Typography, CardActions, Button } from '@mui/material';
import type { SessionNote } from '../types/index';

interface NoteCardProps {
  note: SessionNote;
  onDelete: (id: number) => void;
}

export const NoteCard = ({ note, onDelete }: NoteCardProps) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{note.clientName}</Typography>
        <Typography color="text.secondary">
          {new Date(note.sessionDate).toLocaleDateString()}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          {note.notes.substring(0, 100)}
          {note.notes.length > 100 && '...'}
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          Duration: {note.duration} minutes
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" color="error" onClick={() => onDelete(note.id)}>
          Delete
        </Button>
      </CardActions>
    </Card>
  );
};
