import styles from './Hero.module.scss';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles['hero__bg-shape']}>
        <svg viewBox="0 0 700 850" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M700 0 H 150 C 150 0, 50 150, 100 300 C 150 450, 300 550, 250 700 C 200 850, 700 850, 700 850 V 0 Z" fill="#FFF1DA" />
        </svg>
      </div>

      <div className={`container ${styles.hero__content}`}>
        <div className={styles.hero__text}>
          <span className={styles.hero__subtitle}>Best Destinations around the world</span>
          <h1 className={styles.hero__title}>
            Travel,{' '}
            <span>
              enjoy
              <svg
                className={styles.hero__titleDecore}
                preserveAspectRatio="none"
                width="385"
                height="12"
                viewBox="0 0 385 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M381.82 8.36C377.94 8.04 373.82 8.16 369.97 8.16C333.20 8.09 296.43 7.65 259.66 7.20C218.47 6.70 177.29 6.14 136.10 5.63C104.57 5.25 73.04 4.89 41.51 4.61C30.32 4.51 19.12 4.48 7.92 4.55L10.38 7.03C20.67 7.37 31.03 7.31 41.34 7.20C81.67 6.78 122.02 6.56 162.37 6.44C213.91 6.28 265.47 6.13 317.02 6.00C334.35 5.96 351.69 6.01 369.01 6.18C374.97 6.23 380.99 6.21 386.90 6.58C385.18 7.15 383.52 7.77 381.82 8.36Z" fill="#DF6951" />
                <path d="M381.56 5.86C377.29 5.42 372.64 5.84 368.50 5.75C333.40 4.96 298.24 4.81 263.16 4.64C221.72 4.44 180.25 4.20 138.82 3.93C107.03 3.73 75.23 3.56 43.44 3.51C32.15 3.50 20.85 3.54 9.56 3.66C10.28 5.86 12.39 7.43 15.02 7.84C24.47 9.33 34.00 9.31 43.51 9.26C83.84 9.03 124.19 8.92 164.53 8.91C216.07 8.91 267.62 8.90 319.16 8.90C336.49 8.91 353.81 8.91 371.13 8.97C376.54 8.98 382.03 8.82 387.28 8.36C385.59 7.50 383.67 6.79 381.56 5.86Z" fill="#DF6951" />
              </svg>
            </span>{' '}
            and live a new and full life
          </h1>
          <p className={styles.hero__desc}>
            Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
          </p>
          <div className={styles.hero__actions}>
            <Link href="#find-out-more" className={styles['hero__btn-primary']}>
              Find out more
            </Link>
            <button className={styles['hero__play-btn']}>
              <span className={styles.icon} /> Play Demo
            </button>
          </div>
        </div>

        <div className={styles.hero__image} />
      </div>
    </section>
  );
};

export default Hero;
