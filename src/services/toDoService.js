import { getAuth, signInAnonymously } from "firebase/auth";
import {
  collection,
  doc,
  setDoc,
  addDoc,
  query,
  where,
  getDocs,
  orderBy,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { app, db } from "../../firebaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

const auth = getAuth(app);

export const signInAnonymousUserService = async () => {
  try {
    const storedUid = await AsyncStorage.getItem("uid");
    if (storedUid) {
      return storedUid;
    }
    await signInAnonymously(auth);
    const newUid = auth.currentUser.uid;
    await AsyncStorage.setItem("uid", newUid);

    return newUid;
  } catch (error) {
    throw error;
  }
};

export const setDataService = async (
  uid,
  title,
  task,
  dateTime,
  selectedCategory
) => {
  try {
    const createdAt = new Date();
    const docRef = await addDoc(collection(db, "todo"), {
      uid: uid,
      task: task,
      title: title,
      dateTime: dateTime,
      createdAt: createdAt,
      selectedCategory: selectedCategory,
    });

    // Return the newly created todo with its ID
    return {
      id: docRef.id,
      uid,
      title,
      task,
      dateTime: dateTime instanceof Date ? dateTime.toISOString() : dateTime,
      selectedCategory,
      createdAt: createdAt.toISOString(),
    };
  } catch (error) {
    throw error;
  }
};

export const getDataService = async (uid) => {
  try {
    const q = query(
      collection(db, "todo"),
      where("uid", "==", uid),
      orderBy("createdAt", "asc")
    );

    const querySnapshot = await getDocs(q);

    const todos = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();

      todos.push({
        id: doc.id,
        title: data.title,
        task: data.task,
        uid: data.uid,
        dateTime: data.dateTime?.toDate().toISOString() || null,
        selectedCategory: data.selectedCategory || "default",
        createdAt: data.createdAt?.toDate().toISOString() || null,
      });
    });
    return todos;
  } catch (error) {
    throw error;
  }
};

export const updateDataService = async (
  docId,
  title,
  task,
  dateTime,
  selectedCategory
) => {
  try {
    const docRef = doc(db, "todo", docId);

    await updateDoc(docRef, {
      title,
      task,
      dateTime,
      selectedCategory,
    });
  } catch (error) {
    throw error;
  }
};

export const deleteDataService = async (docId) => {
  try {
    await deleteDoc(doc(db, "todo", docId));
  } catch (error) {
    throw error;
  }
};
