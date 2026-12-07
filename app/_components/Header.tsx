import Image from "next/image";
import styles from "./Header.module.css";
import Link from "next/link";

export default function Header() {
    return (
        <div className={styles.header}>
            <div></div>
            <Link
                href="/"
                className={styles.logoWrapper}
            >
                <Image 
                    src="logo.svg"
                    alt=""
                    fill
                    className={styles.logoImage}
                />
            </Link>

            <div></div>
        </div>
    );
}