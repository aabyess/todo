import { Todo } from "@/types/todo";
import TodoItem from "@/components/TodoItem";

interface Props {
  title: string;
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onClick: (id: number) => void;
}

export default function TodoSection({
  title,
  todos,
  onToggle,
  onClick,
}: Props) {
  return (
    <section>
      <h2 className="text-xl font-bold mb-6">{title}</h2>
      <ul className="space-y-3">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => onToggle(todo)}        // ✅ 감싸기
            onClick={() => onClick(todo.id)}       // ✅ 감싸기
          />
        ))}
      </ul>
    </section>
  );
}
