import { useEffect, useRef, useState } from "react";
import "./MomentsGallery.css";

const FLOATING_ACCENTS = [
  { id: 1, symbol: "♡", left: "5%", top: "7%", size: "44px", delay: "0s", duration: "6.4s" },
  { id: 2, symbol: "✧", left: "92%", top: "11%", size: "22px", delay: "1.1s", duration: "5.2s" },
  { id: 3, symbol: "♥", left: "90%", top: "44%", size: "20px", delay: "1.7s", duration: "5.8s" },
  { id: 4, symbol: "♡", left: "4%", top: "52%", size: "48px", delay: "0.7s", duration: "6.8s" },
  { id: 5, symbol: "✧", left: "8%", top: "86%", size: "24px", delay: "1.4s", duration: "5.5s" },
  { id: 6, symbol: "♡", left: "90%", top: "84%", size: "38px", delay: "0.4s", duration: "6.1s" },
];

const GALLERY_MOMENTS = [
  {
    number: "01",
    caption: "A day to remember.",
    photo: "/images/moments-gallery/moment-1.jpg",
    photoAlt: "Mirror selfie together in yellow printed kurta and plaid shirt",
    objectPosition: "36% 22%",
    aspectRatio: "16 / 10",
    layout: "feature-wide",
  },
  {
    number: "02",
    caption: "Happiness looks better with you.",
    photo: "/images/moments-gallery/moment-2.jpg",
    photoAlt: "Smiling together outdoors with finger-heart detail",
    objectPosition: "50% 62%",
    aspectRatio: "3 / 4",
    layout: "companion",
  },
  {
    number: "03",
    caption: "Just another beautiful moment.",
    photo: "/images/moments-gallery/moment-3.jpg",
    photoAlt: "Graduation celebration together holding ceremony folders",
    objectPosition: "48% 58%",
    aspectRatio: "3 / 4",
    layout: "trio",
  },
  {
    number: "04",
    caption: "My favourite memories.",
    photo: "/images/moments-gallery/moment-4.jpg",
    photoAlt: "Sweet affectionate kiss on the cheek",
    objectPosition: "50% 40%",
    aspectRatio: "3 / 4",
    layout: "trio-offset",
  },
  {
    number: "05",
    caption: "Smiles that stay forever.",
    photo: "/images/moments-gallery/moment-5.jpg",
    photoAlt: "Sitting together under the sky smiling with flower stickers",
    objectPosition: "28% 35%",
    aspectRatio: "4 / 3",
    layout: "trio",
  },
  {
    number: "06",
    caption: "Together is my favourite place.",
    photo: "/images/moments-gallery/moment-6.jpg",
    photoAlt: "Warm close selfie together by the metal gate",
    objectPosition: "52% 28%",
    aspectRatio: "16 / 10",
    layout: "feature-wide",
  },
  {
    number: "07",
    caption: "Little moments, big memories.",
    photo: "/images/moments-gallery/moment-7.jpg",
    photoAlt: "Playful college uniform selfie with puppy filter",
    objectPosition: "25% 15%",
    aspectRatio: "4 / 3",
    layout: "companion",
  },
  {
    number: "08",
    caption: "Every picture tells our story.",
    photo: "/images/moments-gallery/moment-8.jpg",
    photoAlt: "Standing together outside college gate in signed farewell tees",
    objectPosition: "48% 85%",
    aspectRatio: "3 / 4.2",
    layout: "trio",
  },
  {
    number: "09",
    caption: "A memory worth keeping.",
    photo: "/images/moments-gallery/moment-9.jpg",
    photoAlt: "Warm hug together in vintage film frame",
    objectPosition: "50% 50%",
    aspectRatio: "4 / 3",
    layout: "trio-offset",
  },
  {
    number: "10",
    caption: "My favourite kind of happiness.",
    photo: "/images/moments-gallery/moment-10.jpg",
    photoAlt: "Outdoor selfie together with butterfly accents",
    objectPosition: "42% 15%",
    aspectRatio: "4 / 3",
    layout: "trio",
  },
  {
    number: "11",
    caption: "More memories to make.",
    photo: "/images/moments-gallery/moment-11.jpg",
    photoAlt: "Holding hands up together outdoors by the lake",
    objectPosition: "50% 92%",
    aspectRatio: "3 / 4.4",
    layout: "duo-portrait",
  },
  {
    number: "12",
    caption: "Always a special place in my heart.",
    photo: "/images/moments-gallery/moment-12.jpg",
    photoAlt: "Sweet kiss on the cheek while smiling with eyes closed",
    objectPosition: "55% 15%",
    aspectRatio: "4 / 3",
    layout: "duo-wide",
  },
];

function MomentsGallery({ onContinue, onBack }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const dialogRef = useRef(null);
  const pressedOutsideRef = useRef(false);

  const activeMoment = GALLERY_MOMENTS[selectedIndex];

  const openLightbox = (index) => {
    setSelectedIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      setIsLightboxOpen(false);
    }
  };

  const showPrevious = () => {
    setSelectedIndex(
      (current) => (current - 1 + GALLERY_MOMENTS.length) % GALLERY_MOMENTS.length
    );
  };

  const showNext = () => {
    setSelectedIndex((current) => (current + 1) % GALLERY_MOMENTS.length);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isLightboxOpen && !dialog.open) {
      dialog.showModal();
    }
  }, [isLightboxOpen]);

  const isPointerOutside = (event, element) => {
    const rect = element.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handleDialogPointerDown = (event) => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    pressedOutsideRef.current = isPointerOutside(event, dialog);
  };

  const handleDialogPointerUp = (event) => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    if (pressedOutsideRef.current && isPointerOutside(event, dialog)) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  const handleDialogKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  };

  return (
    <section
      className="gallery-screen"
      aria-labelledby="gallery-heading"
    >
      {/* Subtle decorative hearts & sparkles */}
      <div className="gallery-ambience" aria-hidden="true">
        {FLOATING_ACCENTS.map((item) => (
          <span
            key={item.id}
            className="gallery-float-accent"
            style={{
              left: item.left,
              top: item.top,
              fontSize: item.size,
              "--float-delay": item.delay,
              "--float-duration": item.duration,
            }}
          >
            {item.symbol}
          </span>
        ))}
      </div>

      <div className="gallery-container">
        <header className="gallery-header gallery-reveal">
          <p className="gallery-eyebrow">EVERY PICTURE HAS A STORY</p>

          <h1 id="gallery-heading" className="gallery-heading">
            Moments to Remember
          </h1>

          <p className="gallery-subtitle">
            Different moments, different memories, but one person who makes them
            all special.
          </p>
        </header>

        {/* Editorial photography album grid */}
        <div className="gallery-grid">
          {GALLERY_MOMENTS.map((moment, index) => (
            <article
              key={moment.number}
              className={`album-card album-card-${moment.layout} gallery-reveal`}
            >
              <button
                type="button"
                className="album-card-button"
                onClick={() => openLightbox(index)}
                aria-label={`Open photo ${moment.number}: ${moment.caption}`}
              >
                <div className="album-frame">
                  <span className="album-serial">{moment.number}</span>

                  <img
                    src={moment.photo}
                    alt={moment.photoAlt}
                    className="album-photo"
                    style={{
                      aspectRatio: moment.aspectRatio,
                      objectPosition: moment.objectPosition,
                    }}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                  />

                  <span className="album-expand-pill" aria-hidden="true">
                    View ✧
                  </span>
                </div>

                <div className="album-caption-area">
                  <span className="album-caption-index">
                    MOMENT {moment.number}
                  </span>
                  <p className="album-caption">{moment.caption}</p>
                </div>
              </button>
            </article>
          ))}
        </div>

        <nav
          className="gallery-navigation gallery-reveal"
          aria-label="Chapter navigation"
        >
          <button
            type="button"
            className="gallery-back-button"
            onClick={onBack}
          >
            ← Back
          </button>

          <button
            type="button"
            className="gallery-continue-button"
            onClick={onContinue}
          >
            Continue <span>♡</span>
          </button>
        </nav>
      </div>

      <p className="gallery-footer">
        A whole album of reasons I smile ♡
      </p>

      {/* Native top-layer modal lightbox */}
      <dialog
        ref={dialogRef}
        className="lightbox-dialog"
        aria-labelledby="lightbox-title"
        {...{ closedby: "any" }}
        onClose={() => setIsLightboxOpen(false)}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
        onKeyDown={handleDialogKeyDown}
      >
        <div className="lightbox-shell">
          <header className="lightbox-topbar">
            <p className="lightbox-counter">
              MOMENT {activeMoment.number} OF{" "}
              {String(GALLERY_MOMENTS.length).padStart(2, "0")}
            </p>

            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              autoFocus
            >
              ✕
            </button>
          </header>

          <div className="lightbox-stage" key={activeMoment.number}>
            <img
              src={activeMoment.photo}
              alt={activeMoment.photoAlt}
              className="lightbox-photo"
            />
          </div>

          <div className="lightbox-details">
            <h1 id="lightbox-title" className="lightbox-caption">
              &ldquo;{activeMoment.caption}&rdquo;
            </h1>

            <div className="lightbox-controls">
              <button
                type="button"
                className="lightbox-nav-button"
                onClick={showPrevious}
                aria-label="Previous photo"
              >
                ← Previous
              </button>

              <span className="lightbox-hint-keys" aria-hidden="true">
                ♡
              </span>

              <button
                type="button"
                className="lightbox-nav-button"
                onClick={showNext}
                aria-label="Next photo"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}

export default MomentsGallery;
