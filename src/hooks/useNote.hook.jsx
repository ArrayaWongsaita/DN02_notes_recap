import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createNoteApi,
  deleteNoteByIdApi,
  editNoteByIdApi,
  getNoteByIdApi,
  getNotesApi,
} from "../apis/notes.api";

export function useNotes() {
  return useQuery({
    queryKey: ["notes", "list"],
    queryFn: async () => {
      const res = await getNotesApi();
      return res.data.data.items;
    },
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteNoteByIdApi,
    onSuccess: (_, noteId) => {
      queryClient.invalidateQueries({
        queryKey: ["notes", "list"],
      });
      queryClient.removeQueries({
        queryKey: ["notes", "detail", noteId],
      });
    },
  });
}

export function useCreateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createNoteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notes", "list"],
      });
    },
  });
}

export function useNoteOne(noteId) {
  return useQuery({
    queryKey: ["notes", "detail", noteId],
    queryFn: async () => {
      const res = await getNoteByIdApi(noteId);
      return res.data.data;
    },
  });
}

export function useEditNote(noteId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => editNoteByIdApi(noteId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notes", "list"],
      });

      queryClient.removeQueries({
        queryKey: ["notes", "detail", noteId],
      });
    },
  });
}
