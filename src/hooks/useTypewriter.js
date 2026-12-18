import { useEffect, useState } from 'react';

export function useTypewriter(words = [], options = {}) {
  const { typingSpeed = 68, deletingSpeed = 38, pauseDelay = 1800 } = options;
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(() => (words[0] ? words[0].length : 0));
  const [isDeleting, setIsDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!words.length || reducedMotion) return undefined;

    const currentWord = words[wordIndex] || '';
    let delay = typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = pauseDelay;
    } else if (isDeleting && charIndex === 0) {
      delay = 320;
    } else if (isDeleting) {
      delay = deletingSpeed;
    }

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      } else if (isDeleting) {
        setCharIndex((prev) => prev - 1);
      } else {
        setCharIndex((prev) => prev + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [words, wordIndex, charIndex, isDeleting, reducedMotion, typingSpeed, deletingSpeed, pauseDelay]);

  if (!words.length) return { text: '', reducedMotion };
  if (reducedMotion) return { text: words[0], reducedMotion };

  const activeWord = words[wordIndex] || '';
  return {
    text: activeWord.slice(0, charIndex),
    reducedMotion,
  };
}
