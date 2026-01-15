"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./Header.module.css";

export default function Header() {
  const router = useRouter();

  const handleLogoClick = () => {
    router.push("/");     
    router.refresh();      
  };

  return (
    <header className={styles.header}>
      <div className="layout">
        <div className={styles.inner}>
          <button
            className={styles.logoButton}
            onClick={handleLogoClick}
            aria-label="홈으로 이동"
          >
            <Image
              src="/logo.png"
              alt="do it"
              width={90}
              height={28}
              priority
            />
          </button>
        </div>
      </div>
    </header>
  );
}
