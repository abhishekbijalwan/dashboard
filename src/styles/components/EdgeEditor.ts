import { COLOR_ERROR } from "../../constants";

export const edgeEditorStyles = {
  container: (hasErrors: boolean) => ({
    background: "#070b12",
    border: `1px solid ${hasErrors ? "rgba(239,68,68,0.35)" : "#1e293b"}`,
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  }),
  header: {
    display: "flex" as const,
    justifyContent: "space-between" as const,
    marginBottom: 6,
  },
  edgeLabel: {
    fontSize: 9,
    color: "#cedaec",
    fontWeight: 700,
  },
  deleteButton: {
    background: "none",
    border: "none",
    color: "#f87171",
    cursor: "pointer" as const,
    fontSize: 14,
    lineHeight: 1,
  },
  errorItem: {
    color: COLOR_ERROR,
    fontSize: 10,
    marginTop: 3,
  },
};
