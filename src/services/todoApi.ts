// services/todoApi.ts

const BASE_URL = "https://assignment-todolist-api.vercel.app/api";
const TENANT_ID = "kinoko"; // ← 기존 방식 그대로 사용

export type UpdateTodoPayload = {
  name?: string;
  memo?: string;
  isCompleted?: boolean;
  imageUrl?: string;
};

/* =====================
   Todo 기본 API
===================== */

export const getTodos = async () => {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items`);
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
};

export const getTodo = async (id: number) => {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items/${id}`);
  if (!res.ok) throw new Error("Failed to fetch todo");
  return res.json();
};

export const createTodo = async (name: string) => {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name }),
  });

  if (!res.ok) throw new Error("Failed to create todo");
  return res.json();
};

export const updateTodo = async (
  id: number,
  payload: UpdateTodoPayload
) => {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Failed to update todo");
  return res.json();
};

export const deleteTodo = async (id: number) => {
  const res = await fetch(`${BASE_URL}/${TENANT_ID}/items/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete todo");
};

/* =====================
   ✅ 이미지 업로드 API
===================== */

export const uploadImage = async (file: File) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(
    `${BASE_URL}/${TENANT_ID}/images/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error("Image upload failed");
  }

  return res.json() as Promise<{ url: string }>;
};
