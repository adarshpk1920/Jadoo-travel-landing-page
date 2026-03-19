import React from 'react';
import styles from './Destinations.module.scss';
import Image from 'next/image';

const destinationsData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1996&auto=format&fit=crop',
    location: 'Rome, Italy',
    price: '$5,42k',
    duration: '10 Days Trip',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop',
    location: 'London, UK',
    price: '$4.2k',
    duration: '12 Days Trip',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2020&auto=format&fit=crop',
    location: 'Full Europe',
    price: '$15k',
    duration: '28 Days Trip',
  },
];

const Destinations = () => {
  return (
    <section className={styles.destinations} id="destinations">
      <div className="container">
        <h3 className={styles.destinations__subtitle}>Top Selling</h3>
        <h2 className={styles.destinations__title}>Top Destinations</h2>

        <div className={styles.destinations__grid}>
          {destinationsData.map((dest) => (
            <div key={dest.id} className={styles.destinations__card}>
               {/* Using an img tag here because we are using external unsplash urls without next config */}
               <img src={dest.image} alt={dest.location} className={styles.destinations__image} />
               <div className={styles.destinations__content}>
                 <div className={styles.destinations__row}>
                   <span className={styles.destinations__name}>{dest.location}</span>
                   <span className={styles.destinations__price}>{dest.price}</span>
                 </div>
                 <div className={styles.destinations__duration}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#000000" xmlns="http://www.w3.org/2000/svg">
                      <polygon points="3 11 22 2 13 21 11 13 3 11" />
                    </svg>
                    <span>{dest.duration}</span>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
