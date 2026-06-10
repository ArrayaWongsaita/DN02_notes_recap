import { api } from "../libs/api";

const user = { id: "b1b4c3d0-3a7c-4d9f-b99f-db18c179afe1" };
export const getNotesApi = () => {
  return api.get(`/users/${user.id}/notes`);
};

export const deleteNoteByIdApi = (noteId) => {
  return api.delete(`/users/${user.id}/notes/${noteId}`);
};

export const createNoteApi = (data) => {
  return api.post(`/users/${user.id}/notes`, data);
};

export const getNoteByIdApi = (noteId) => {
  return api.get(`/users/${user.id}/notes/${noteId}`);
};

export const editNoteByIdApi = (noteId, data) => {
  return api.patch(`/users/${user.id}/notes/${noteId}`, data);
};
