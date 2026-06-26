import styles from "./Paper.module.css";
import { ReactNode } from "react";

type PaperProps = {
  children?: ReactNode;
  className?: string;
};

export default function Paper({
  children,
  className = "",
}: PaperProps) {
  return (
    <div className={`${styles.paper} ${className}`}>
      {children}
    </div>
  );
}