import axios from 'axios';
import type { Note } from '../types/note';

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
});


export interface FetchNotesResponse {
  notes: Note[];
  total: number;
  totalPages: number;
}

export const fetchNotes = async (page: number = 1, perPage: number = 12, search: string = ''): Promise<FetchNotesResponse> => {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    params: { page, perPage, search },
  });
  return data;
};

export const createNote = async (title: string, content: string): Promise<Note> => {
  const { data } = await api.post<Note>('/notes', { title, content });
  return data;
};

export const deleteNote = async (id: string): Promise<void> => {
  await api.delete(`/notes/${id}`);
};