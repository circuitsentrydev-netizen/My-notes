
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from 'react';

import { Note, Category } from '../types';
import { storage } from '../utils/storage';
import { useAuth } from './AuthContext';

interface NotesContextType {
  notes: Note[];
  isLoading: boolean;
  addNote: (note: Omit<Note, 'id' | 'userId' | 'dateAdded'>) => Promise<void>;
  updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  getNotesByCategory: (category: Category) => Note[];
  searchNotes: (query: string, category?: Category) => Note[];
  sortNotes: (notes: Note[], ascending: boolean) => Note[];
  refreshNotes: () => Promise<void>;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export function NotesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();

  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshNotes = useCallback(async () => {
    if (!user) {
      setNotes([]);
      setIsLoading(false);
      return;
    }

    try {
      const allNotes = await storage.getNotes();
      setNotes(allNotes.filter(note => note.userId === user.id));
    } catch (error) {
      console.error('Failed to load notes:', error);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshNotes();
  }, [refreshNotes]);

  const addNote = useCallback(async (
    data: Omit<Note, 'id' | 'userId' | 'dateAdded'>
  ) => {
    if (!user) return;

    const newNote: Note = {
      ...data,
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      userId: user.id,
      dateAdded: new Date().toISOString(),
    };

    const allNotes = await storage.getNotes();

    allNotes.push(newNote);

    await storage.saveNotes(allNotes);
    await refreshNotes();
  }, [user, refreshNotes]);

  const updateNote = useCallback(async (
    id: string,
    updates: Partial<Note>
  ) => {
    if (!user) return;

    const allNotes = await storage.getNotes();

    const index = allNotes.findIndex(
      note => note.id === id && note.userId === user.id
    );

    if (index === -1) return;

    allNotes[index] = {
      ...allNotes[index],
      ...updates,
      id: allNotes[index].id,
      userId: allNotes[index].userId,
      dateUpdated: new Date().toISOString(),
    };

    await storage.saveNotes(allNotes);
    await refreshNotes();
  }, [user, refreshNotes]);

  const deleteNote = useCallback(async (id: string) => {
    if (!user) return;

    const allNotes = await storage.getNotes();

    const updatedNotes = allNotes.filter(
      note => !(note.id === id && note.userId === user.id)
    );

    await storage.saveNotes(updatedNotes);
    await refreshNotes();
  }, [user, refreshNotes]);

  const getNotesByCategory = useCallback((category: Category) => {
    if (category === 'all') return notes;

    return notes.filter(note => note.category === category);
  }, [notes]);

  const searchNotes = useCallback((
    query: string,
    category: Category = 'all'
  ) => {
    const filteredNotes = getNotesByCategory(category);

    if (!query.trim()) return filteredNotes;

    const search = query.toLowerCase();

    return filteredNotes.filter(note =>
      note.content.toLowerCase().includes(search) ||
      (note.title && note.title.toLowerCase().includes(search))
    );
  }, [getNotesByCategory]);

  const sortNotes = useCallback((
    list: Note[],
    ascending: boolean
  ) => {
    return [...list].sort((a, b) => {
      const firstDate = new Date(a.dateAdded).getTime();
      const secondDate = new Date(b.dateAdded).getTime();

      return ascending
        ? firstDate - secondDate
        : secondDate - firstDate;
    });
  }, []);

  return (
    <NotesContext.Provider
      value={{
        notes,
        isLoading,
        addNote,
        updateNote,
        deleteNote,
        getNotesByCategory,
        searchNotes,
        sortNotes,
        refreshNotes,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export const useNotes = () => {
  const context = useContext(NotesContext);

  if (!context) {
    throw new Error('useNotes must be used within NotesProvider');
  }

  return context;
};
