import { Container, Typography, CssBaseline, CircularProgress, Alert } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useSessionNotes } from './modules/notes/hooks/useSessionNotes';
import { NoteForm } from './modules/notes/components/NoteForm';
import { NoteList } from './modules/notes/components/NoteList';

const theme = createTheme();

function App() {
  const { notes, loading, error, addNote, deleteNote } = useSessionNotes();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="md">
        <Typography variant="h4" component="h1" gutterBottom sx={{ mt: 4, mb: 4 }}>
          Session Notes
        </Typography>

        <NoteForm addNote={addNote} />

        {loading && <CircularProgress sx={{ display: 'block', margin: 'auto', mt: 4 }} />}
        {error && <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>}

        {!loading && !error && <NoteList notes={notes} onDelete={deleteNote} />}
      </Container>
    </ThemeProvider>
  );
}

export default App;