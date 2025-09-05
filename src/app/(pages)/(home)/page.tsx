import Search from "./components/Search";
import styles from "./page.module.scss";



export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.headerText}>Runescape Bestiary</h1>
      </div>
      <div className={styles.searchContainer}>
        <label className={styles.searchLabel}>Search by name, area or level</label>
        <Search />
      </div>
    </div>
  );
}
