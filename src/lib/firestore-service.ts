
"use server";

import { db } from "./firebase";
import { collection, addDoc, doc, updateDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import type { Category, Account } from "./types";

// Helper function to get the user's subcollection reference
const getUserSubcollection = (userId: string, collectionName: string) => {
  return collection(db, "users", userId, collectionName);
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

    