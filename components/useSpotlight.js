import { useEffect } from 'react';

// Finds every element with a data-spotlight attribute on the current page
// and makes its .spotlight child follow the cursor via CSS variables.
export function useSpotlight() {
  useEffect(() => {
    const cards = document.querySelectorAll('[data-spotlight]');

    function handleMove(e) {
      const rect = this.getBoundingClientRect();
      this.style.setProperty('--x', `${((e.clientX - rect.left) / rect.width) * 100}%`);
      this.style.setProperty('--y', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    }

    cards.forEach((card) => card.addEventListener('pointermove', handleMove));
    return () => cards.forEach((card) => card.removeEventListener('pointermove', handleMove));
  }, []);
}
