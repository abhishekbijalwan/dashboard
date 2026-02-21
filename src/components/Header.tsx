import React from "react";
import { headerStyles } from "../styles/components/Header";

interface HeaderProps {
  nodeCount: number;
  edgeCount: number;
  globalError?: string;
  onImportToggle: () => void;
  onCopyJson: (callback: () => void) => void;
  onDownloadJson: () => void;
  onJsonToggle: (isActive: boolean) => void;
  isJsonActive: boolean;
  onAddNode: () => void;
  isCopied?: boolean;
}

interface HeaderButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  accent?: string;
  active?: boolean;
}

const HeaderButton: React.FC<HeaderButtonProps> = ({
  onClick,
  children,
  accent = "#6366f1",
  active = false,
}) => (
  <button onClick={onClick} style={headerStyles.headerButton(active, accent)}>
    {children}
  </button>
);

export const Header: React.FC<HeaderProps> = ({
  nodeCount,
  edgeCount,
  globalError,
  onImportToggle,
  onCopyJson,
  onDownloadJson,
  onJsonToggle,
  isJsonActive,
  onAddNode,
  isCopied,
}) => {
  return (
    <header style={headerStyles.container}>
      <div style={headerStyles.logo}>
        <svg style={headerStyles.svg} viewBox="0 0 26 26" fill="none">
          <circle
            cx="6"
            cy="13"
            r="4.5"
            fill="none"
            stroke="#818cf8"
            strokeWidth="1.5"
            opacity="0.7"
          />
          <circle
            cx="20"
            cy="6"
            r="4.5"
            fill="none"
            stroke="#6366f1"
            strokeWidth="1.5"
          />
          <circle
            cx="20"
            cy="20"
            r="4.5"
            fill="none"
            stroke="#6366f1"
            strokeWidth="1.5"
            opacity="0.8"
          />
          <circle cx="6" cy="13" r="2" fill="#818cf8" opacity="0.6" />
          <circle cx="20" cy="6" r="2" fill="#6366f1" />
          <circle cx="20" cy="20" r="2" fill="#6366f1" opacity="0.8" />
          <path
            d="M10 11.5 L16 8.5"
            stroke="#6366f1"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.4"
          />
          <path
            d="M10 14.5 L16 17.5"
            stroke="#6366f1"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.4"
          />
        </svg>
        <span style={headerStyles.logoText}>flow</span>
      </div>

      <div style={headerStyles.divider} />

      <span style={headerStyles.stats}>
        {nodeCount} nodes · {edgeCount} edges
      </span>

      {globalError && (
        <span style={headerStyles.errorBadge}>⚠ {globalError}</span>
      )}

      <div style={headerStyles.spacer} />

      <div style={headerStyles.buttonGroup}>
        <HeaderButton onClick={onImportToggle}>
          &#11014;&nbsp;Import
        </HeaderButton>
        <HeaderButton onClick={() => onCopyJson(() => {})} accent="#34d399">
          {isCopied ? <>&#9745; Copied</> : <>&#9635; Copy</>}
        </HeaderButton>
        <HeaderButton onClick={onDownloadJson} accent="#a78bfa">
          &#11015;&nbsp;&nbsp;Export
        </HeaderButton>
        <HeaderButton
          onClick={() => onJsonToggle(!isJsonActive)}
          active={isJsonActive}
          accent="#818cf8"
        >
          JSON
        </HeaderButton>
      </div>

      <button onClick={onAddNode} style={headerStyles.addNodeButton}>
        + Node
      </button>
    </header>
  );
};

Header.displayName = "Header";
