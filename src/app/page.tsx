"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Todo } from "@/types/todo";
import { getTodos, createTodo, updateTodo } from "@/services/todoApi";
import TodoItem from "@/components/TodoItem";
import styles from "./Home.module.css";

export default function Home() {
  const router = useRouter();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  const handleAdd = async () => {
    if (!text.trim()) return;
    const newTodo = await createTodo(text);
    setTodos((prev) => [...prev, newTodo]);
    setText("");
  };

  const handleToggle = async (todo: Todo) => {
    const updated = await updateTodo(todo.id, {
      isCompleted: !todo.isCompleted,
    });
    setTodos((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  };

  const todoList = todos.filter((t) => !t.isCompleted);
  const doneList = todos.filter((t) => t.isCompleted);

  return (
    <main className={styles.page}>
      {/*  공통 레이아웃 기준선 */}
      <div className="layout">
        <div className={styles.container}>
          {/* 입력 */}
          <div className={styles.inputRow}>
            <input
              className={styles.input}
              placeholder="할 일을 입력해주세요"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            />
            <button className={styles.addBtn} onClick={handleAdd}>
              + 추가하기
            </button>
          </div>

          {/* 리스트 */}
          <div className={styles.lists}>
            {/* TODO */}
            <section className={styles.section}>
              <span className={`${styles.sectionHeader} ${styles.todo}`}>
                TO DO
              </span>

              {todoList.length === 0 ? (
                <p className={styles.empty}>할 일이 없어요</p>
              ) : (
                <ul>
                  {todoList.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={() => handleToggle(todo)}
                      onClick={() => router.push(`/items/${todo.id}`)}
                    />
                  ))}
                </ul>
              )}
            </section>

            {/* DONE */}
            <section className={styles.section}>
              <span className={`${styles.sectionHeader} ${styles.done}`}>
                DONE
              </span>

              {doneList.length === 0 ? (
                <p className={styles.empty}>완료된 일이 없어요</p>
              ) : (
                <ul>
                  {doneList.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={() => handleToggle(todo)}
                      onClick={() => router.push(`/items/${todo.id}`)}
                    />
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
