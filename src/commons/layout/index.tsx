import styles from "./styles.module.css";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>Header</header>
      <div className={styles.gap} />
      <div className={styles.banner}>Banner</div>
      <div className={styles.gap} />
      <nav className={styles.navigation}>Navigation</nav>
      <main className={styles.children}>{children}</main>
      <footer className={styles.footer}>Footer</footer>
    </div>
  );
}
