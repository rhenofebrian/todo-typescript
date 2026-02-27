import type { Todo } from "../types/types";
import * as s from "../styles/style";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}
const ItemList = ({ todo, onToggle, onDelete }: Props) => {
  return (
    <li style={s.item}>
      <span
        onClick={() => onToggle(todo.id)}
        style={{
          cursor: "pointer",
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        style={{ backgroundColor: "red", color: "white" }}
      >
        Delete
      </button>
    </li>
  );
};
export default ItemList;
