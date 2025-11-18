import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  signInAnonymousUserService,
  setDataService,
  getDataService,
  updateDataService,
  deleteDataService,
} from "../services/toDoService";

export const signInAnonymousUser = createAsyncThunk(
  "auth/loginAnonymously",
  async () => {
    try {
      const uid = await signInAnonymousUserService();
      return uid;
    } catch (error) {
      throw error;
    }
  }
);

export const setData = createAsyncThunk(
  "data/setData",
  async ({ uid, title, task, dateTime, selectedCategory }) => {
    try {
      return await setDataService(uid, title, task, dateTime, selectedCategory);
    } catch (error) {
      throw error;
    }
  }
);

export const getData = createAsyncThunk("data/getData", async ({ uid }) => {
  try {
    const todos = await getDataService(uid);
    return todos;
  } catch (error) {
    throw error;
  }
});

export const updateData = createAsyncThunk(
  "data/updateData",
  async ({ docId, title, task, dateTime, selectedCategory }) => {
    try {
      return await updateDataService(
        docId,
        title,
        task,
        dateTime,
        selectedCategory
      );
    } catch (error) {
      throw error;
    }
  }
);

export const deleteData = createAsyncThunk(
  "data/deleteData",
  async ({ docId }) => {
    try {
      return await deleteDataService(docId);
    } catch (error) {
      throw error;
    }
  }
);
