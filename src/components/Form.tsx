import { useState } from "react";
import * as s from "../styles/style";

interface Props {
  onAdd: (text: string) => void;
}

const Form = ({ onAdd }: Props) => {
  const [text, SetText] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmed = text.trim();

    if (!trimmed) return;

    onAdd(trimmed);
    SetText("");
  };

  return (
    <form onSubmit={handleSubmit} style={s.form}>
      <input
        value={text}
        onChange={(e) => SetText(e.target.value)}
        placeholder="Add your Todo.."
      />
      <button type="submit">Add</button>
    </form>
  );
};
export default Form;
