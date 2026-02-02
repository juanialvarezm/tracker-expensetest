import { useEffect } from 'react';

export const useKeyboardShortcuts = (keyMap: Record<string, () => void>) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            // Check for combinations
            const combo = [
                event.ctrlKey ? 'Ctrl' : '',
                event.shiftKey ? 'Shift' : '',
                event.altKey ? 'Alt' : '',
                event.key
            ].filter(Boolean).join('+');

            // Check specific key match
            if (keyMap[event.key]) {
                keyMap[event.key]();
                return;
            }

            // Check normalized lower case for single letters if no modifiers
            if (!event.ctrlKey && !event.altKey && !event.metaKey && keyMap[event.key.toLowerCase()]) {
                // Avoid triggering on inputs
                if (['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement).tagName)) return;
                keyMap[event.key.toLowerCase()]();
            }

            // Check combo
            if (keyMap[combo]) {
                event.preventDefault(); // prevent default browser action for shortcuts
                keyMap[combo]();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [keyMap]);
};
