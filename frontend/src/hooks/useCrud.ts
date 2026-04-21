"use client";
import { useState, useEffect } from "react";

export function useCrud(endpoint: string) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/${endpoint}`);
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [endpoint]);

  const deleteItem = async (id: string) => {
    const token = localStorage.getItem("adminToken");
    await fetch(`http://localhost:5000/api/${endpoint}/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchItems();
  };

  const createItem = async (formData: FormData) => {
    const token = localStorage.getItem("adminToken");
    await fetch(`http://localhost:5000/api/${endpoint}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
    fetchItems();
  };

  const updateItem = async (id: string, formData: FormData) => {
    const token = localStorage.getItem("adminToken");
    await fetch(`http://localhost:5000/api/${endpoint}/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    });
    fetchItems();
  };

  return { data, loading, fetchItems, deleteItem, createItem, updateItem };
}
