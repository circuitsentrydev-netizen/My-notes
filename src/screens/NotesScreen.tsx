
import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNotes } from '../context/NotesContext';
import { Note, Category } from '../types';

export default function NotesScreen({ navigation }: any) {
  const { notes, deleteNote } = useNotes();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('all');
  const [sortNewest, setSortNewest] = useState(true);

  const filteredNotes = useMemo(() => {
    let result =
      category === 'all'
        ? notes
        : notes.filter(note => note.category === category);

    if (search.trim()) {
      const value = search.toLowerCase();

      result = result.filter(
        note =>
          (note.title || '').toLowerCase().includes(value) ||
          note.content.toLowerCase().includes(value)
      );
    }

    return [...result].sort((a, b) => {
      const dateA = new Date(a.dateUpdated || a.dateAdded).getTime();
      const dateB = new Date(b.dateUpdated || b.dateAdded).getTime();

      return sortNewest ? dateB - dateA : dateA - dateB;
    });
  }, [notes, category, search, sortNewest]);

  // Open an existing note using its ID.
  const handleEdit = (item: Note) => {
    navigation.navigate('AddEditNote', {
      noteId: item.id,
    });
  };

  // Delete note with confirmation.
  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteNote(id),
        },
      ]
    );
  };

  const renderNote = ({ item }: { item: Note }) => (
    <TouchableOpacity
      style={styles.noteCard}
      activeOpacity={0.8}
      onPress={() => handleEdit(item)}
    >
      <View style={styles.noteHeader}>
        <Text style={styles.noteTitle} numberOfLines={1}>
          {item.title || 'Untitled Note'}
        </Text>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => handleEdit(item)}
          >
            <Ionicons
              name="create-outline"
              size={21}
              color="#16a34a"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDelete(item.id)}
          >
            <Ionicons
              name="trash-outline"
              size={20}
              color="#ef4444"
            />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.noteContent} numberOfLines={3}>
        {item.content}
      </Text>

      <View style={styles.noteFooter}>
        <Text style={styles.categoryText}>
          {item.category.toUpperCase()}
        </Text>

        <Text style={styles.dateText}>
          {new Date(
            item.dateUpdated || item.dateAdded
          ).toLocaleDateString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const categories: Category[] = [
    'all',
    'work',
    'study',
    'personal',
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>My Notes</Text>
          <Text style={styles.subtitle}>
            Keep your thoughts organised.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => setSortNewest(!sortNewest)}
        >
          <Ionicons
            name="swap-vertical"
            size={21}
            color="#16a34a"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={20}
          color="#888"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search your notes..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons
              name="close-circle"
              size={19}
              color="#999"
            />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.categoryContainer}>
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.categoryButton,
              category === item && styles.activeCategory,
            ]}
          >
            <Text
              style={[
                styles.categoryButtonText,
                category === item && styles.activeCategoryText,
              ]}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Your Notes</Text>

        <Text style={styles.noteCount}>
          {filteredNotes.length} notes
        </Text>
      </View>

      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={renderNote}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons
              name="document-text-outline"
              size={48}
              color="#bbb"
            />

            <Text style={styles.emptyTitle}>
              No notes found
            </Text>

            <Text style={styles.emptyText}>
              Create a note to get started.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('AddEditNote')}
      >
        <Ionicons name="add" size={24} color="#fff" />

        <Text style={styles.addButtonText}>
          Add Note
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#172033',
  },

  subtitle: {
    fontSize: 14,
    color: '#8490a3',
    marginTop: 5,
  },

  sortButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#dcfce7',
    justifyContent: 'center',
    alignItems: 'center',
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingHorizontal: 15,
    height: 52,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#edf0f4',
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#172033',
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },

  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5eaf0',
  },

  activeCategory: {
    backgroundColor: '#16a34a',
    borderColor: '#16a34a',
  },

  categoryButtonText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
  },

  activeCategoryText: {
    color: '#fff',
  },

  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#172033',
  },

  noteCount: {
    fontSize: 12,
    color: '#8490a3',
  },

  listContent: {
    paddingBottom: 100,
    flexGrow: 1,
  },

  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#edf0f4',
  },

  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  noteTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#172033',
    marginRight: 10,
  },

  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  editButton: {
    padding: 6,
    marginRight: 5,
    backgroundColor: '#dcfce7',
    borderRadius: 8,
  },

  deleteButton: {
    padding: 6,
  },

  noteContent: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 21,
  },

  noteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#16a34a',
    letterSpacing: 0.5,
  },

  dateText: {
    fontSize: 11,
    color: '#94a3b8',
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#334155',
    marginTop: 14,
  },

  emptyText: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 6,
  },

  addButton: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    left: 20,
    height: 54,
    borderRadius: 15,
    backgroundColor: '#16a34a',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  addButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 8,
  },
});
