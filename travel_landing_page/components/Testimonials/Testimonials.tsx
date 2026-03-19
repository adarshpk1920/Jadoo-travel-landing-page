"use client";

import React, { useState, useEffect } from 'react';
import styles from './Testimonials.module.scss';

const testimonialsData = [
  {
    id: 1,
    quote: '“On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.”',
    author: 'Mike taylor',
    location: 'Lahore, Pakistan',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=256&auto=format&fit=crop'
  },
  {
    id: 2,
    quote: '“After going through a number of sites, I had to settle for Jadoo because honestly it was a no brainer trying someone else”',
    author: 'Sarah Connor',
    location: 'Globetrotter',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop'
  },
  {
    id: 3,
    quote: '“Jadoo is recognized as one of the finest travel agencies. When it came to planning our trip, they were simply the absolute best.”',
    author: 'Chris Thomas',
    location: 'CEO of Red Button',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&auto=format&fit=crop'
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const currentTestimonial = testimonialsData[currentIndex];
  // the next testimonial in the array (for the card behind)
  const nextTestimonial = testimonialsData[(currentIndex + 1) % testimonialsData.length];

  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={`container ${styles.testimonials__container}`}>
        <div className={styles.testimonials__left}>
          <h3 className={styles.testimonials__subtitle}>Testimonials</h3>
          <h2 className={styles.testimonials__title}>What People Say<br />About Us.</h2>

          <div className={styles.testimonials__dots}>
            {testimonialsData.map((_, idx) => (
              <span
                key={idx}
                className={`${styles.testimonials__dot} ${idx === currentIndex ? styles['testimonials__dot--active'] : ''}`}
                onClick={() => setCurrentIndex(idx)}
              ></span>
            ))}
          </div>
        </div>

        <div className={styles.testimonials__right}>
          <div className={styles.testimonials__cardsContainer}>
            {/* Background Card */}
            <div className={`${styles.testimonials__card} ${styles['testimonials__card--bg']} ${styles.fadeAnim}`}>
              <p className={styles.testimonials__quote}>{nextTestimonial.quote}</p>
              <div className={styles.testimonials__info}>
                <span className={styles.testimonials__author}>{nextTestimonial.author}</span>
                <span className={styles.testimonials__location}>{nextTestimonial.location}</span>
              </div>
            </div>

            {/* Foreground Card */}
            <div key={currentTestimonial.id} className={`${styles.testimonials__card} ${styles['testimonials__card--fg']} ${styles.slideAnim}`}>
              <img src={currentTestimonial.avatar} alt={currentTestimonial.author} className={styles.testimonials__avatar} />
              <p className={styles.testimonials__quote}>{currentTestimonial.quote}</p>
              <div className={styles.testimonials__info}>
                <span className={styles.testimonials__author}>{currentTestimonial.author}</span>
                <span className={styles.testimonials__location}>{currentTestimonial.location}</span>
              </div>
            </div>
          </div>

          <div className={styles.testimonials__arrows}>
            <button aria-label="Previous Testimonial" className={styles.testimonials__arrow} onClick={handlePrev}>
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 9L8 2L15 9" stroke="#BCB7C2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button aria-label="Next Testimonial" className={styles.testimonials__arrow} onClick={handleNext}>
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L8 8L15 1" stroke="#3E2E4D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
