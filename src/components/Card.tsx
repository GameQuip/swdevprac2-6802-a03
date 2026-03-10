import React from "react";
import styles from "./card.module.css";

const Card: React.FC = () => {
  const venueImage =
    "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800";

  return (
    <div className={styles.card}>
      <img
        src={venueImage}
        alt="Premium Meeting Room"
        className={styles.cardImage}
      />
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>The Bloom Pavilion</h3>
        <p className={styles.cardDescription}>
          A stunning bouquet hall where love blossoms and unforgettable memories
          are made.
        </p>
      </div>
    </div>
  );
};

export default Card;
