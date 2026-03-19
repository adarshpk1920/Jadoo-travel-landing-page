import React from 'react';
import styles from './Services.module.scss';

const servicesData = [
  {
    id: 1,
    icon: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf8befd5647f6ee006_calculated-weather.svg',
    title: 'Calculated Weather',
    description: 'Built Wicket longer admire do barton vanity itself do in it.',
  },
  {
    id: 2,
    icon: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617b4ffef312fc9c2c00637b_best-flights.svg',
    title: 'Best Flights',
    description: 'Engrossed listening. Park gate sell they west hard for the.',
  },
  {
    id: 3,
    icon: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617b5305a737275d341ee519_local-events.png',
    title: 'Local Events',
    description: 'Barton vanity itself do in it. Preferred to sportsmen it engrossed listening.',
  },
  {
    id: 4,
    icon: 'https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938cf4df7bb609a9a5f21_customization.svg',
    title: 'Customization',
    description: 'We deliver outsourced aviation services for military customers',
  },
];

const Services = () => {
  return (
    <section className={styles.services} id="services">
      {/* Plus Decor Pattern */}
      <div className={styles.services__decoration}>
        <svg viewBox="0 0 153 166" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.4">
            {/* Top row */}
            <path d="M11 0V22M0 11H22" stroke="#FF7D68" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 0V22M40 11H62" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M91 0V22M80 11H102" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M131 0V22M120 11H142" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            
            {/* Row 2 */}
            <path d="M11 36V58M0 47H22" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 36V58M40 47H62" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M91 36V58M80 47H102" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M131 36V58M120 47H142" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

            {/* Row 3 - Colored Plus */}
            <path d="M11 72V94M0 83H22" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 72V94M40 83H62" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M91 72V94M80 83H102" stroke="#747DEF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M131 72V94M120 83H142" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

            {/* Row 4 */}
            <path d="M51 108V130M40 119H62" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M91 108V130M80 119H102" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M131 108V130M120 119H142" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>

            {/* Row 5 */}
            <path d="M91 144V166M80 155H102" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M131 144V166M120 155H142" stroke="#DFDFDF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </svg>
      </div>

      <div className="container">
        <h3 className={styles.services__subtitle}>Category</h3>
        <h2 className={styles.services__title}>We Offer Best Services</h2>

        <div className={styles.services__grid}>
          {servicesData.map((service) => (
            <div key={service.id} className={styles.services__card}>
              <div className={styles.services__icon}>
                <img src={service.icon} alt={service.title} />
              </div>
              <h4 className={styles['services__card-title']}>{service.title}</h4>
              <p className={styles['services__card-desc']}>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
