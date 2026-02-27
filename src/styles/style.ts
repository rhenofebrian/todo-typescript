import type { CSSProperties } from "react";

export const container: CSSProperties = {
  width: "100%",
  maxWidth: 420,
  margin: "0 auto",
  background: "white",
  padding: 24,
  borderRadius: 14,
  boxShadow: "0 10px 25px rgba(0,0,0,1)",
};

export const form: CSSProperties = {
  display: "flex",
  gap: 8,
};

export const list: CSSProperties = {
  listStyle: "none",
  padding: 12,
  margin: "16px 0",
  borderRadius: 12,
  background: "#ffffff",

  display: "flex",
  flexDirection: "column",
  gap: 10,
};

export const item: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid",
};
