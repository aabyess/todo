"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  getTodo,
  updateTodo,
  deleteTodo,
  uploadImage,
} from "@/services/todoApi";
import { Todo } from "@/types/todo";
import styles from "./TodoDetail.module.css";

export default function TodoDetailPage() {
  const router = useRouter();
  const params = useParams();
  const itemId = Number(params.itemId);

  const [todo, setTodo] = useState<Todo | null>(null);
  const [name, setName] = useState("");
  const [memo, setMemo] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);
  const [image, setImage] = useState<File | null>(null);

  useEffect(() => {
    if (isNaN(itemId)) return;

    getTodo(itemId).then((data) => {
      setTodo(data);
      setName(data.name);
      setMemo(data.memo ?? "");
      setIsCompleted(data.isCompleted);
    });
  }, [itemId]);

  const validateImage = (file: File) => {
    const isSizeOk = file.size <= 5 * 1024 * 1024;
    const isEnglishName = /^[a-zA-Z0-9._-]+$/.test(file.name);
    const isTypeOk = ["image/png", "image/jpeg"].includes(file.type);
    return isSizeOk && isEnglishName && isTypeOk;
  };

  const handleSave = async () => {
    if (!todo) return;

    let imageUrl = todo.imageUrl;

    try {
      if (image) {
        const result = await uploadImage(image);
        imageUrl = result.url;
      }

      await updateTodo(todo.id, {
        name,
        memo,
        isCompleted,
        imageUrl,
      });

      router.push("/");
    } catch (e) {
      console.error(e);
      alert("저장 중 오류가 발생했습니다.");
    }
  };

  const handleDelete = async () => {
    if (!todo) return;
    await deleteTodo(todo.id);
    router.push("/");
  };

  if (!todo) return <p className="p-8">로딩 중...</p>;

  return (
    <main className={styles.container}>
      {/* 제목 */}
      <div className={styles.titleRow}>
        <input
          className={styles.titleInput}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div
          className={`${styles.checkButton} ${
            isCompleted ? styles.completed : ""
          }`}
          onClick={() => setIsCompleted((v) => !v)}
        >
          {isCompleted && (
            <svg width="12" height="12" stroke="white" strokeWidth="3">
              <path d="M2 6l3 3 5-6" fill="none" />
            </svg>
          )}
        </div>
      </div>

      {/* 본문 */}
      <div className={styles.content}>
        <div className={styles.imageBox}>
          <div className={styles.imageFrame}>
            {(image || todo.imageUrl) ? (
              <img
                src={image ? URL.createObjectURL(image) : todo.imageUrl}
                className={styles.preview}
              />
            ) : (
              <span>이미지 없음</span>
            )}

            <label className={styles.addButton}>
              +
              <input
                type="file"
                hidden
                accept="image/png,image/jpeg"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  if (!validateImage(file)) {
                    alert(
                      "이미지는 영어 파일명 / PNG·JPG / 5MB 이하만 가능합니다."
                    );
                    return;
                  }

                  setImage(file);
                }}
              />
            </label>
          </div>
        </div>

        <div className={styles.memoBox}>
          <p className={styles.memoTitle}>Memo</p>
          <textarea
            className={styles.memoTextarea}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
          />
        </div>
      </div>

      {/* 버튼 */}
      <div className={styles.actions}>
        <button className={styles.saveBtn} onClick={handleSave}>
          ✓ 수정 완료
        </button>
        <button className={styles.deleteBtn} onClick={handleDelete}>
          ✕ 삭제하기
        </button>
      </div>
    </main>
  );
}
