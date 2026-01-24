import type { Job } from "../lib/jobs";
import styles from "../app/jobs.module.css";

export default function JobCard({ job }: { job: Job }) {
  return (
    <article className={styles.card} key={job.id}>
      <div className={styles.cardTop}>
        <div>
          <h3 className={styles.jobTitle}>{job.title}</h3>
          <div className={styles.company}>{job.company} • {job.location}</div>
        </div>
        <div className={styles.posted}>{job.postedAt}</div>
      </div>
      <p className={styles.description}>{job.description}</p>
      <div className={styles.tagRow}>
        {job.tags.map((t) => (
          <span className={styles.tag} key={t}>{t}</span>
        ))}
      </div>
    </article>
  );
}
