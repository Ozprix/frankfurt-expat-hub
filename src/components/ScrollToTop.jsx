import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Suspense can delay the target on first navigation into a lazy route.
    const targetId = hash.slice(1);
    if (!targetId) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const scrollToTarget = () => {
      const target = document.getElementById(targetId);
      if (!target) return false;
      target.scrollIntoView();
      return true;
    };
    if (scrollToTarget()) return undefined;
    const observer = new MutationObserver(() => {
      if (scrollToTarget()) observer.disconnect();
    });
    observer.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
    const timer = window.setTimeout(() => observer.disconnect(), 3000);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
