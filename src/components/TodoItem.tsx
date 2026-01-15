"use client";

import { Todo } from "@/types/todo";
import styles from "./TodoItem.module.css";

interface Props {
  todo: Todo;
  onToggle: () => void;
  onClick?: () => void;
}

export default function TodoItem({ todo, onToggle, onClick }: Props) {
  return (
    <li
      className={`${styles.item} ${todo.isCompleted ? styles.done : ""}`}
      onClick={onClick}
    >
      <div
        className={`${styles.checkbox} ${
          todo.isCompleted ? styles.checked : ""
        }`}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
      >
        {todo.isCompleted && (
          <svg width="10" height="10" stroke="white" strokeWidth="3">
            <path d="M1 5l3 3 5-6" fill="none" />
          </svg>
        )}
      </div>

      <span
        className={`${styles.text} ${
          todo.isCompleted ? styles.line : ""
        }`}
      >
        {todo.name}
      </span>
    </li>
  );
}
