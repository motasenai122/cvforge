const STORAGE_KEY = 'cvforge_draft';

function saveDraft(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getDraft() {
    const draft = localStorage.getItem(STORAGE_KEY);
    return draft ? JSON.parse(draft) : null;
}

function clearDraft() {
    localStorage.removeItem(STORAGE_KEY);
}

// Export functions for use in other scripts
window.Storage = { saveDraft, getDraft, clearDraft };
