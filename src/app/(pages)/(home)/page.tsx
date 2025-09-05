import Search from "./components/search/Search";
import MonsterCard from "./components/monsterCard/MonsterCard";
import styles from "./page.module.scss";

import { fetchMonsters } from "@/lib/api";

interface Monster {
  value: number;
}



export default async function Home() {

  const monsters : Monster[] = await fetchMonsters();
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
     {monsters.map((monster: Monster) => (
          <MonsterCard key={monster.value} id={monster.value} />
        ))}
      </div>
    </div>
  );
}



