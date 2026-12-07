import styles from "./styles.module.css";

const CATEGORIES = [
  { id: "", label: "All" },
  { id: "world", label: "World" },
  { id: "politics", label: "Politics" },
  { id: "business", label: "Business" },
  { id: "technology", label: "Technology" },
  { id: "science", label: "Science" },
  { id: "sport", label: "Sport" },
  { id: "culture", label: "Culture" },
];

const Categories = ({ active, onChange }) => {
  return (
    <nav className={styles.categories} aria-label="News categories">
      <span className={styles.label}>Explore</span>
      <div className={styles.scroller}>
        <div className={styles.list}>
          {CATEGORIES.map((category) => {
            const isActive = category.id === active;

            return (
              <button
                key={category.id}
                className={`${styles.category} ${isActive ? styles.active : ""}`}
                aria-pressed={isActive}
                onClick={() => onChange(category.id)}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Categories;
