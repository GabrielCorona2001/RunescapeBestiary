import Search from "./components/search/Search";
import MonsterCard from "./components/monsterCard/MonsterCard";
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

      <div className={styles.monsterListGrid}>
        {/* Monster List */}

        <MonsterCard />
        <MonsterCard />
        <MonsterCard />
      </div>
    </div>
  );
}
