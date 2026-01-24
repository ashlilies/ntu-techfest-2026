import Header from "../components/Header";
import JobList from "../components/JobList";
import styles from "./jobs.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.shell}>
        <Header />

        <div className={styles.searchRow}>
          <input className={styles.search} placeholder="Search jobs, e.g. 'frontend', 'remote'" />
        </div>

        <JobList />

        <aside className={styles.card}>
          <h3 style={{marginBottom:8}}>Saved Jobs</h3>
          <p style={{color:'#6b6b6b',fontSize:13}}>You don't have any saved jobs yet.</p>
        </aside>
      </div>
    </div>
  );
}
