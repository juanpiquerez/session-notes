import { supabase } from '../supabase/client';
import type { SessionNote } from '../types';

export const fetchNotes = async (): Promise<SessionNote[]> => {
  const { data, error } = await supabase.from('notes').select('*');
  if (error) {
    console.error('Error fetching notes:', error);
    throw error;
  }
  return data.map((note: any) => ({
    id: note.id,
    clientName: note.client_name,
    sessionDate: note.created_at,
    notes: note.notes,
    duration: note.duration,
  }));
};

export const addNote = async (note: Omit<SessionNote, 'id' | 'sessionDate'>): Promise<SessionNote> => {
  const { data, error } = await supabase
    .from('notes')
    .insert([{ client_name: note.clientName, notes: note.notes, duration: note.duration }])
    .select();

  if (error) {
    console.error('Error adding note:', error);
    throw error;
  }
  if (!data || data.length === 0) {
    throw new Error('Failed to add note: No data returned');
  }
  return {
    id: data[0].id,
    clientName: data[0].client_name,
    sessionDate: data[0].created_at,
    notes: data[0].notes,
    duration: data[0].duration,
  };
};

export const deleteNote = async (id: number): Promise<void> => {
  const { error } = await supabase.from('notes').delete().match({ id });
  if (error) {
    console.error('Error deleting note:', error);
    throw error;
  }
};
