const saveManager = {
    // A more robust check to see if localStorage is available
    storageAvailable: () => {
        let storage;
        try {
            storage = window.localStorage;
            const x = '__storage_test__';
            storage.setItem(x, x);
            storage.removeItem(x);
            return true;
        } catch (e) {
            console.error("localStorage is not available:", e);
            return false;
        }
    },

    // A function to save the score to localStorage
    saveScore: (score) => {
        if (saveManager.storageAvailable()) {
            try {
                localStorage.setItem('clickerGameScore', score.toString());
                console.log('Score saved:', score);
            } catch (e) {
                console.error("Error saving to localStorage:", e);
            }
        } else {
            console.warn('Cannot save score: localStorage not available.');
        }
    },

    // A function to load the score from localStorage
    loadScore: () => {
        if (saveManager.storageAvailable()) {
            try {
                const savedScore = localStorage.getItem('clickerGameScore');
                console.log('Loaded score from localStorage:', savedScore);
                if (savedScore) {
                    return parseInt(savedScore, 10);
                }
            } catch (e) {
                console.error("Error loading from localStorage:", e);
            }
        } else {
            console.warn('Cannot load score: localStorage not available.');
        }
        console.log('No saved score found, starting at 0.');
        return 0;
    }
};
