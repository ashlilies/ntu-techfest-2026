import { jobs } from "../lib/jobs";
import JobCard from "./JobCard";
import styles from "../app/jobs.module.css";

export default function JobList() {
  return (
    <section className={styles.list}>
      {jobs.map((job) => (
        <JobCard job={job} key={job.id} />
      ))}
    </section>
  );
}
