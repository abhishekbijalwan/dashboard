import React from "react";
import { COLOR_ERROR } from "../constants";
import { labelStyle } from "../styles";

interface FormFieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  children,
}) => (
  <div style={{ marginBottom: 12 }}>
    <label style={labelStyle}>{label}</label>
    {children}
    {error && (
      <div style={{ color: COLOR_ERROR, fontSize: 10, marginTop: 3 }}>
        {error}
      </div>
    )}
  </div>
);

FormField.displayName = "FormField";
