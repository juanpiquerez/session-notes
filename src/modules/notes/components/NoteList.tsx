import { useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button } from '@mui/material';
import Grid from '@mui/material/Grid';
import type { SessionNote } from '../types/index';
import { NoteCard } from './NoteCard';

interface NoteListProps {
  notes: SessionNote[];
  onDelete: (id: number) => void;
}

export const NoteList = ({ notes, onDelete }: NoteListProps) => {
  const [open, setOpen] = useState(false);
  const [selectedNoteId, setSelectedNoteId] = useState<number | null>(null);

  const handleClickOpen = (id: number) => {
    setSelectedNoteId(id);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedNoteId(null);
  };

  const handleConfirmDelete = () => {
    if (selectedNoteId) {
      onDelete(selectedNoteId);
    }
    handleClose();
  };

  return (
    <>
      <Grid container spacing={2}>
        {notes.map((note) => (
          <Grid
            item
            key={note.id}
            xs={12}
            sm={6}
            md={4}
          >
            <NoteCard note={note} onDelete={handleClickOpen} />
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Delete Note</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this note? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
