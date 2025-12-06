import { useEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';

export default function ContactForm({ open, onClose }) {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (open) {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );

      gsap.fromTo(
        modalRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', delay: 0.08 }
      );
    }
  }, [open]);

  // Close modal with ESC key
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  if (!open) return null;

  return (
    <div ref={overlayRef} class="modal-overlay" onClick={onClose}>
      <div class="modal" ref={modalRef} onClick={(e) => e.stopPropagation()}>
        <h2 class="modal-title">Let's connect</h2>
        <p class="modal-subtitle">
          Send me a message and I’ll respond shortly.
        </p>

        <form
          method="POST"
          action="https://formspree.io/f/mgvgzrpn"
          class="form"
        >
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>

          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" />
          </label>

          <label>
            Message
            <textarea
              rows="5"
              name="message"
              placeholder="Tell me what you're working on..."
            />
          </label>

          <button type="submit" class="button primary form-submit">
            Send message
          </button>
        </form>

        <button class="button ghost modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
