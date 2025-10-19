import styles from "./styles.module.css";

export default function Diaries() {
  return (
    <div className={styles.diaries}>
      <div className={styles.gap1} />
      <div className={styles.search}>Search</div>
      <div className={styles.gap2} />
      <div className={styles.main}>Main</div>
      <div className={styles.gap3} />
      <div className={styles.pagination}>Pagination</div>
      <div className={styles.gap4} />
    </div>
  );
}
