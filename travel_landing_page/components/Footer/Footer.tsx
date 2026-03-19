import React from 'react';
import styles from './Footer.module.scss';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className={styles.footer} id="contact">
      <div className={`container ${styles.footer__content}`}>
        <div className={styles.footer__brand}>
          <h2>Jadoo.</h2>
          <p>Book your trip in minute, get full Control for much longer.</p>
        </div>

        <div className={styles.footer__column}>
          <h3>Company</h3>
          <ul>
            <li><Link href="#navbar">About</Link></li>
            <li><Link href="#navbar">Careers</Link></li>
            <li><Link href="#navbar">Mobile</Link></li>
          </ul>
        </div>

        <div className={styles.footer__column}>
          <h3>Contact</h3>
          <ul>
            <li><Link href="#navbar">Help/FAQ</Link></li>
            <li><Link href="#navbar">Press</Link></li>
            <li><Link href="#navbar">Affilates</Link></li>
          </ul>
        </div>

        <div className={styles.footer__column}>
          <h3>More</h3>
          <ul>
            <li><Link href="#navbar">Airlinefees</Link></li>
            <li><Link href="#navbar">Airline</Link></li>
            <li><Link href="#navbar">Low fare tips</Link></li>
          </ul>
        </div>

        <div className={styles.footer__column}>
          <div className={styles.footer__socials}>
            <a href="#!" className={styles.icon}>
              <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/6182cf4274a44e6e7da73a69_social-facebook.svg" alt="Facebook" />
            </a>
            <a href="#!" className={styles.icon}>
              <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/6182d0e504bd110c32a33720_social-instagram.png" alt="Instagram" />
            </a>
            <a href="#!" className={styles.icon}>
              <img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/6182cf4143539f10af511cb4_social-twitter.svg" alt="Twitter" />
            </a>
          </div>
          <span className={styles.footer__store}>Discover our app</span>
          <div className={styles['footer__store-btns']}>
            <a href="#!"><img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938ce9e2702000e6cd442_Google-Play.svg" alt="Google Play" /></a>
            <a href="#!"><img src="https://cdn.prod.website-files.com/6170700f1a1db6b3a0ac16ed/617938ce5c0563f505c2699e_Play-Store.svg" alt="Apple Store" /></a>
          </div>
        </div>
      </div>

      <div className={styles.footer__bottom}>
        <p>All rights reserved @jadoo.co</p>
      </div>
    </footer>
  );
};

export default Footer;
