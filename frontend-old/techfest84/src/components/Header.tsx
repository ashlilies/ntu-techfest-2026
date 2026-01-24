import styles from "../app/jobs.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div>
        <h1 className={styles.title}>Job Listings</h1>
        <p className={styles.subtitle}>Find your next role — curated jobs</p>
      </div>
    </header>
  );
}
