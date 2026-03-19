import React from 'react';
import styles from './Logos.module.scss';

const logos = [
  { id: 1, name: 'Axon', url: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf9e2702befb6cd457_logo-avon.png' },
  { id: 2, name: 'Jetstar', url: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938d05c891c4cf1ca713a_logo-jetstar.png' },
  { id: 3, name: 'Expedia', url: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf9f94ee62add0ce04_logo-expedia.png' },
  { id: 4, name: 'Qantas', url: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf9ff2818825438ce4_logo-qantas.png' },
  { id: 5, name: 'Alitalia', url: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938d04df7bbb8e49a5f22_logo-alitalia.png' },
];

const Logos = () => {
  // Triple the array to ensure perfect seamless looping seamlessly off-screen
  const repeatedLogos = [...logos, ...logos, ...logos];

  return (
    <section className={styles.logos}>
      <div className={`container ${styles.logos__container}`}>
        <div className={styles.logos__track}>
          {repeatedLogos.map((logo, index) => (
            <div key={`${logo.id}-${index}`} className={styles.logos__item}>
               <img src={logo.url} alt={logo.name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Logos;
