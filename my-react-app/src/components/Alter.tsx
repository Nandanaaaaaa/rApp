import React, { type ReactNode } from "react";

interface Props {
  children: ReactNode; //can pass html component on react system
}

const Alert = ({ children }: Props) => {
  return <div className="alert alert-danger">{children}</div>;
};

export default Alert;
