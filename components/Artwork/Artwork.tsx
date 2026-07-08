import { ReactNode } from "react";
import styles from "./Artwork.module.css";

type ArtworkProps = {
    children: ReactNode;
};

export default function Artwork({ children }: ArtworkProps) {
    return (
        <div className={styles.artwork}>
            {children}
        </div>
    );
}