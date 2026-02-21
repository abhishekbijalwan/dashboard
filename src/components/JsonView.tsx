import React, { useMemo } from "react";
import type { FlowSchema } from "../types";

interface JsonViewProps {
  data: FlowSchema;
}

export const JsonView: React.FC<JsonViewProps> = ({ data }) => {
  const highlightedHtml = useMemo(() => {
    const jsonString = JSON.stringify(data, null, 2);
    return jsonString
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"([^"]+)":/g, '<span class="json-key">"$1"</span>:')
      .replace(/: "([^"]*)"/g, ': <span class="json-value">"$1"</span>')
      .replace(/: (true|false)/g, ': <span class="json-boolean">$1</span>')
      .replace(/: (null)/g, ': <span class="json-null">$1</span>')
      .replace(/: (-?\d+\.?\d*)/g, ': <span class="json-number">$1</span>');
  }, [data]);

  return (
    <pre
      style={
        {
          margin: 0,
          fontSize: 11,
          lineHeight: 1.75,
          color: "#94a3b8",
          fontFamily: "'JetBrains Mono', monospace",
          overflow: "auto",
        } as React.CSSProperties
      }
      dangerouslySetInnerHTML={{ __html: highlightedHtml }}
    />
  );
};

JsonView.displayName = "JsonView";
