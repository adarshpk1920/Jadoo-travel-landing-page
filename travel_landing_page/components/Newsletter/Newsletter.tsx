'use client';

import styles from './Newsletter.module.scss';

const Newsletter = () => {
  return (
    <section className={styles.newsletter}>
      <div className={`container ${styles.newsletter__container}`}>
        <div className={styles.newsletter__box}>
          <div className={styles.newsletter__bgWrapper}>
            <div className={styles.newsletter__decoTop} />
            <div className={styles.newsletter__decoBottom} />
          </div>

          <div className={styles.newsletter__iconSend}>
            <img
              src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/61829084f89d5e3f298e80e8_send-now.png"
              alt="Send"
            />
          </div>

          <h2 className={styles.newsletter__title}>
            Subscribe to get information, latest news and other<br />interesting offers about Jadoo
          </h2>

          <form className={styles.newsletter__form} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.newsletter__inputWrapper}>
              <svg width="21" height="18" viewBox="0 0 21 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4H17C17.5523 4 18 4.44772 18 5V13C18 13.5523 17.5523 14 17 14H4C3.44772 14 3 13.5523 3 13V5C3 4.44772 3.44772 4 4 4Z" stroke="#39425D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M18 5L10.5 10L3 5" stroke="#39425D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <input type="email" placeholder="Your email" required />
            </div>
            <button type="submit" className={`btn ${styles.newsletter__btn}`}>Subscribe</button>
          </form>
        </div>

        <div className={styles.newsletter__plusDeco}>
          <svg width="153" height="166" viewBox="0 0 153 166" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="plusDecoGrid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M15 10V20M10 15H20" stroke="#E5E5EB" strokeWidth="2" strokeLinecap="round" />
              </pattern>
            </defs>
            <rect width="153" height="166" fill="url(#plusDecoGrid)" />
            <path d="M135 10V20M130 15H140" stroke="#FF7D68" strokeWidth="2" strokeLinecap="round" />
            <path d="M45 70V80M40 75H50" stroke="#5E3BE1" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
