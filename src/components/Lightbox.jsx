import { useEffect } from 'react';
import { FaChevronLeft, FaChevronRight, FaXmark } from 'react-icons/fa6';
import styles from './Lightbox.module.css';

function Lightbox({ images, activeIndex, onClose, onChangeIndex }) {
  const isOpen = activeIndex !== null && images[activeIndex];

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const current = images[activeIndex];
  const hasMultiple = images.length > 1;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt}
      onClick={onClose}
    >
      <button
        type="button"
        className={styles.closeBtn}
        aria-label="Close image preview"
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </button>

      {hasMultiple && (
        <button
          type="button"
          className={`${styles.navBtn} ${styles.prevBtn}`}
          aria-label="Previous image"
          onClick={(event) => {
            event.stopPropagation();
            onChangeIndex((activeIndex - 1 + images.length) % images.length);
          }}
        >
          <FaChevronLeft aria-hidden="true" />
        </button>
      )}

      <figure
        className={styles.figure}
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={current.src}
          alt={current.alt}
          className={styles.image}
        />
        <figcaption className={styles.captionBar}>
          <span>{current.caption || current.alt}</span>
          <span className={styles.counter}>
            {activeIndex + 1} / {images.length}
          </span>
        </figcaption>
      </figure>

      {hasMultiple && (
        <button
          type="button"
          className={`${styles.navBtn} ${styles.nextBtn}`}
          aria-label="Next image"
          onClick={(event) => {
            event.stopPropagation();
            onChangeIndex((activeIndex + 1) % images.length);
          }}
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default Lightbox;
