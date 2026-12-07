import Image from "next/image";
import styles from "./Header.module.css";
import Link from "next/link";

export default function Header() {
    return (
        <div className={styles.header}>
            <nav className={styles.linkContainer}>
                <Link href="/">КАТАЛОГ</Link>
                <Link href="/">ПРО НАС</Link>
                <Link href="/">КОНТАКТИ</Link>
            </nav>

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

            <nav className={styles.linkContainer}>

            </nav>
        </div>
    );
}