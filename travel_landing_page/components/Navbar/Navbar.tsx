import styles from './Navbar.module.scss';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className={styles.navbar} id="navbar">
      <div className={`container ${styles.navbar__content}`}>
        <div className={styles.navbar__logo}>
          <Link href="/" className={styles.navbar__logoLink}>
            <span className={styles.navbar__logoText}>
              Jad<span className={styles.navbar__logoO}>o</span><span className={styles.navbar__logoO}>o</span>
            </span>
          </Link>
        </div>

        <ul className={styles.navbar__menu}>
          <li><Link href="#destinations" className={styles.navbar__link}>Destinations</Link></li>
          <li><Link href="#hotels" className={styles.navbar__link}>Hotels</Link></li>
          <li><Link href="#flights" className={styles.navbar__link}>Flights</Link></li>
          <li><Link href="#bookings" className={styles.navbar__link}>Bookings</Link></li>
        </ul>

        <div className={styles.navbar__actions}>
          <button className={styles.navbar__btn}>Login</button>
          <button className={`${styles.navbar__btn} ${styles['navbar__btn--outline']}`}>Sign up</button>
          <select className={styles.navbar__lang}>
            <option>EN</option>
            <option>ES</option>
          </select>
        </div>

        <div className={styles['navbar__mobile-toggle']}>☰</div>
      </div>
    </nav>
  );
};

export default Navbar;
