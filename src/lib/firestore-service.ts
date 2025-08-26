
"use server";

import { db } from "./firebase";
import { collection, addDoc, doc, updateDoc, deleteDoc, serverTimestamp, getDocs, query, getDoc, onSnapshot } from "firebase/firestore";
import type { Category, Account, Transaction, SavingsGoal, AppUser } from "./types";

// Helper function to get the user's subcollection reference
const getUserSubcollection = (userId: string, collectionName: string) => {
  return collection(db, "users", userId, collectionName);
};

// User Service
export const getUserRole = async (userId: string): Promise<AppUser['role']> => {
    const userRef = doc(db, "users", userId);
    try {
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
            return userSnap.data().role || 'user';
        }
        return 'user';
    } catch (error) {
        console.error("Error getting user role:", error);
        return 'user'; // Default to 'user' on error
    }
}

export const onUserDocumentChange = (userId: string, callback: (user: AppUser | null) => void) => {
  const userRef = doc(db, 'users', userId);
  return onSnapshot(userRef, (docSnap) => {
    if (docSnap.exists()) {
      callback({ uid: docSnap.id, ...docSnap.data() } as AppUser);
    } else {
      // The document does not exist, so we can't determine a role.
      // The calling function should handle this, e.g., by defaulting to 'user'.
      callback(null);
    }
  }, (error) => {
    console.error("Error listening to user document:", error);
    callback(null);
  });
};


export const updateUserRole = async (userId: string, role: AppUser['role']) => {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, { role });
};

export const updateUserStatus = async (userId: string, status: AppUser['status']) => {
    const userRef = doc(db, "users", userId);
    await updateDoc(userRef, { status });
};


// Category Service
export const addCategory = async (userId: string, category: Omit<Category, 'id' | 'icon'>) => {
  const categoriesCol = getUserSubcollection(userId, "categories");
  await addDoc(categoriesCol, { ...category, createdAt: serverTimestamp() });
};

export const updateCategory = async (userId: string, categoryId: string, category: Partial<Omit<Category, 'id' | 'icon'>>) => {
  const categoryRef = doc(db, "users", userId, "categories", categoryId);
  await updateDoc(categoryRef, { ...category, updatedAt: serverTimestamp() });
};

export const deleteCategory = async (userId: string, categoryId: string) => {
  const categoryRef = doc(db, "users", userId, "categories", categoryId);
  await deleteDoc(categoryRef);
};


// Account Service
export const addAccount = async (userId: string, account: Omit<Account, 'id'>) => {
  const accountsCol = getUserSubcollection(userId, "accounts");
  await addDoc(accountsCol, { ...account, createdAt: serverTimestamp() });
};

export const updateAccount = async (userId: string, accountId: string, account: Partial<Omit<Account, 'id'>>) => {
  const accountRef = doc(db, "users", userId, "accounts", accountId);
  await updateDoc(accountRef, { ...account, updatedAt: serverTimestamp() });
};

export const deleteAccount = async (userId: string, accountId: string) => {
  const accountRef = doc(db, "users", userId, "accounts", accountId);
  await deleteDoc(accountRef);
};

// Transaction Service
export const addTransaction = async (userId: string, transaction: Omit<Transaction, 'id'>) => {
  const transactionsCol = getUserSubcollection(userId, "transactions");
  await addDoc(transactionsCol, { ...transaction, createdAt: serverTimestamp() });
};

export const updateTransaction = async (userId: string, transactionId: string, transaction: Partial<Omit<Transaction, 'id'>>) => {
  const transactionRef = doc(db, "users", userId, "transactions", transactionId);
  await updateDoc(transactionRef, { ...transaction, updatedAt: serverTimestamp() });
};

export const deleteTransaction = async (userId: string, transactionId: string) => {
  const transactionRef = doc(db, "users", userId, "transactions", transactionId);
  await deleteDoc(transactionRef);
};

// Savings Goal Service
export const addSavingsGoal = async (userId: string, goal: Omit<SavingsGoal, 'id'>) => {
    const goalsCol = getUserSubcollection(userId, "savingsGoals");
    await addDoc(goalsCol, { ...goal, createdAt: serverTimestamp() });
};

export const updateSavingsGoal = async (userId: string, goalId: string, goal: Partial<Omit<SavingsGoal, 'id'>>) => {
    const goalRef = doc(db, "users", userId, "savingsGoals", goalId);
    await updateDoc(goalRef, { ...goal, updatedAt: serverTimestamp() });
};

export const deleteSavingsGoal = async (userId: string, goalId: string) => {
    const goalRef = doc(db, "users", userId, "savingsGoals", goalId);
    await deleteDoc(goalRef);
};


// Fetch user-specific data for forms
export const getCategories = async (userId: string): Promise<Category[]> => {
    const categoriesQuery = query(getUserSubcollection(userId, "categories"));
    const snapshot = await getDocs(categoriesQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Category));
}

export const getAccounts = async (userId: string): Promise<Account[]> => {
    const accountsQuery = query(getUserSubcollection(userId, "accounts"));
    const snapshot = await getDocs(accountsQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Account));
}
