import { useEffect, useState } from "react";

export default function MobileStickyBookingBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-16 left-0 right-0 z-40 md:hidden px-4 pb-3 pointer-events-none">
      <a
        href="/sessions"
        className="btn btn-primary w-full pointer-events-auto shadow-lg"
        style={{ height: 48 }}
      >
        Book a session
      </a>
    </div>
  );
}
