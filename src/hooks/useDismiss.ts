import { RefObject, useEffect } from 'react';

export const useDismiss = (
  active: boolean,
  containers: RefObject<HTMLElement>[],
  onDismiss: () => void,
) => {
  useEffect(() => {
    if (!active) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismiss();
    };
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!containers.some(({ current }) => current?.contains(target))) {
        onDismiss();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [active, containers, onDismiss]);
};
