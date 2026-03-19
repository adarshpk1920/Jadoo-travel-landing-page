import styles from './Steps.module.scss';

type Step = {
  id: number;
  color: string;
  title: string;
  desc: string;
};

const stepsData: Step[] = [
  {
    id: 1,
    color: '#F0BB1F',
    title: 'Choose Destination',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
  },
  {
    id: 2,
    color: '#F15A2B',
    title: 'Make Payment',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
  },
  {
    id: 3,
    color: '#006380',
    title: 'Reach Airport on Selected Date',
    desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.',
  },
];

const StepIcon = ({ id }: { id: number }) => {
  if (id === 1) {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="21" height="21" rx="5.5" stroke="white" />
        <circle cx="11" cy="11" r="5" fill="white" />
      </svg>
    );
  }
  if (id === 2) {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 7H20V17C20 18.1046 19.1046 19 18 19H4C2.89543 19 2 18.1046 2 17V7Z" fill="white" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M11 2L20 10V18C20 19.1046 19.1046 20 18 20H4C2.89543 20 2 19.1046 2 18V10L11 2Z" fill="white" />
    </svg>
  );
};

const LeafIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.6033 1.94002C9.44426 -0.219011 5.92383 -0.635882 3.6133 1.67465C1.30277 3.98518 0.4673 7.42468 2.06742 9.42197L0.8166 11.6441C0.58466 12.0561 0.730311 12.5768 1.14234 12.8087C1.55437 13.0407 2.07504 12.895 2.30698 12.483L3.58661 10.2096C5.5583 11.6521 8.84656 10.8653 11.1571 8.55474C13.4676 6.24421 13.7624 4.09904 11.6033 1.94002ZM4.4418 8.01755C3.39706 7.46824 3.01633 6.1627 3.59368 5.10515C4.17103 4.04759 5.48784 3.65593 6.53258 4.20524C7.57732 4.75456 7.95805 6.0601 7.38071 7.11765C6.80336 8.1752 5.48654 8.56686 4.4418 8.01755Z" />
  </svg>
);

const MapIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M14.6148 12.4392L10.3332 11.0106L5.6665 12.5661L1.13159 11.0545C0.98889 11.0069 0.899902 10.8718 0.899902 10.7216V1.79902C0.899902 1.55632 1.15554 1.38372 1.38487 1.46028L5.6665 2.8889L10.3332 1.33334L14.8681 2.84508C15.0108 2.89264 15.0998 3.02766 15.0998 3.17793V12.1005C15.0998 12.3432 14.8442 12.5158 14.6148 12.4392ZM2.23324 2.8093V10.1582L5.00008 11.0805V3.73155L2.23324 2.8093ZM6.33341 3.9619V11.3108L9.66675 10.1997V2.85079L6.33341 3.9619ZM11.0001 2.8093V10.1582L13.7667 11.0805V3.73155L11.0001 2.8093Z" />
  </svg>
);

const SendIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.6826 0.08381C13.5186 0.0267756 13.3547 0.0469046 13.3547 0.0469046L0.686526 1.7371C0.457816 1.76757 0.270912 1.92873 0.205792 2.15286C0.140671 2.377 0.210519 2.61719 0.384666 2.76993L4.17478 6.09575L10.8876 2.50854C11.1396 2.37346 11.4429 2.62887 11.285 2.87186L7.15934 9.20658L10.2798 12.9161C10.4285 13.0934 10.6582 13.1789 10.8876 13.1432C11.117 13.1075 11.2981 12.9567 11.3683 12.741L13.9189 0.612809C13.9555 0.442345 13.9162 0.317206 13.7994 0.200508C13.6826 0.08381 13.6826 0.08381 13.6826 0.08381Z" />
  </svg>
);

const Steps = () => {
  return (
    <section className={styles.steps} id="steps">
      <div className={`container ${styles.steps__container}`}>
        <div className={styles.steps__left}>
          <h3 className={styles.steps__subtitle}>Easy and Fast</h3>
          <h2 className={styles.steps__title}>Book Your Next Trip<br />In 3 Easy Steps</h2>

          <div className={styles.steps__list}>
            {stepsData.map((step) => (
              <div key={step.id} className={styles.steps__item}>
                <div className={styles.steps__icon} style={{ backgroundColor: step.color }}>
                  <StepIcon id={step.id} />
                </div>
                <div className={styles.steps__content}>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.steps__right}>
          <div className={styles.steps__cardMain}>
            <img src="/greece-trip.png" alt="Trip To Greece" className={styles.steps__cardImg} />
            <div className={styles.steps__cardInfo}>
              <h4>Trip To Greece</h4>
              <p>14-29 June | by Robbin joseph</p>
              <div className={styles.steps__cardIcons}>
                <span className={styles.iconCircle}><LeafIcon /></span>
                <span className={styles.iconCircle}><MapIcon /></span>
                <span className={styles.iconCircle}><SendIcon /></span>
              </div>
              <div className={styles.steps__cardFooter}>
                <div className={styles.steps__building}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 14H14V2H8V6H2V14Z" fill="#84829A" />
                  </svg>
                  <span>24 people going</span>
                </div>
                <span className={styles.steps__heart}>♡</span>
              </div>
            </div>

            <div className={styles.steps__cardFloating}>
              <img
                src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=200&auto=format&fit=crop"
                alt="Rome"
                className={styles.steps__floatImg}
              />
              <div className={styles.steps__floatInfo}>
                <span className={styles.steps__floatStatus}>Ongoing</span>
                <h5>Trip to rome</h5>
                <div className={styles.steps__progressText}>
                  <span className={styles.steps__percent}>40%</span> completed
                </div>
                <div className={styles.steps__progressBar}>
                  <div className={styles.steps__progressFill} />
                </div>
              </div>
            </div>

            <div className={styles.steps__blurBg} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Steps;
