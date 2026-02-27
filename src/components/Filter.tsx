import type { FilterStatus } from "../types/types";

interface Props {
  current: FilterStatus;
  onChange: (status: FilterStatus) => void;
}

const Filter = ({ current, onChange }: Props) => {
  return (
    <div style={{ margin: "10px 0" }}>
      {(["all", "active", "completed"] as FilterStatus[]).map((status) => (
        <button
          key={status}
          onClick={() => onChange(status)}
          disabled={current === status}
        >
          {status}
        </button>
      ))}
    </div>
  );
};
export default Filter;
