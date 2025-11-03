import { useState, useEffect } from 'react';
import type { SessionNote } from '../../../types/index';
import { fetchNotes, addNote as addNoteService, deleteNote as deleteNoteService } from '../../../services/supabaseService';

export const useSessionNotes = () => {
  const [notes, setNotes] = useState<SessionNote[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadNotes = async () => {
      setLoading(true);
      try {
        const fetchedNotes = await fetchNotes();
        setNotes(fetchedNotes);
      } catch (err) {
        setError('Failed to fetch notes');
      }
      setLoading(false);
    };
    loadNotes();
  }, []);

  const addNote = async (note: Omit<SessionNote, 'id' | 'sessionDate'>) => {
    setLoading(true);
    try {
      const newNote = await addNoteService(note);
      setNotes((prevNotes) => [...prevNotes, newNote]);
    } catch (err) {
      setError('Failed to add note');
    }
    setLoading(false);
  };

  const deleteNote = async (id: number) => {
    setLoading(true);
    try {
      await deleteNoteService(id);
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    } catch (err) {
      setError('Failed to delete note');
    }
    setLoading(false);
  };

  return { notes, loading, error, addNote, deleteNote };
};
