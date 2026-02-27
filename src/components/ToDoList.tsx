import type { Todo } from "../types/types";
import ItemList from "./ItemList";
import * as s from "../styles/style";

interface Props {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const ToDoList = ({ todos, onToggle, onDelete }: Props) => {
  return (
    <ul style={s.list}>
      {todos.map((todo) => (
        <ItemList
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};
export default ToDoList;
