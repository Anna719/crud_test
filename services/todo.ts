import { auth, db } from "./firebase";
import { collection, addDoc, doc, getDocs } from "firebase/firestore";

export const addToDo = async (title: string): Promise<void> => {
  try {
    const userId = auth.currentUser?.uid;
    if (!userId) {
      throw new Error("User not found");
    }

    const newToDo: ToDo = {
      title,
      isCompleted: false,
      categoryId: null,
      createdAt: new Date(),
      userId,
    };

    await addDoc(collection(db, "todos"), newToDo);
  } catch (error) {
    throw error;
  }
};

// export const getToDo = async (): Promise<ToDo[]> => {
//     const snapshot = await getDocs(collection(db, "todos"))
//     // const todos = snapshot.docs.map()
//     // return todos
// };