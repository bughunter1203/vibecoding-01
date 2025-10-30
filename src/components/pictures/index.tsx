"use client";

import styles from "./styles.module.css";

export default function Pictures() {
  return (
    <div className={styles.pictures}>
      {/* Gap1: 1168 * 32 */}
      <div className={styles.gap1} />

      {/* Filter: 1168 * 48 */}
      <div className={styles.filter}>
        <div>Filter 영역</div>
      </div>

      {/* Gap2: 1168 * 42 */}
      <div className={styles.gap2} />

      {/* Main: 1168 * auto */}
      <div className={styles.main}>
        <div>Main 영역</div>
      </div>
    </div>
  );
}
