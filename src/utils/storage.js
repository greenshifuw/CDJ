const KEYS = {
    SETTINGS: 'cdj_settings',
    CONSTATS: 'cdj_constats'
};

const DEFAULT_SETTINGS = {
    name: 'Maître Chevalier',
    title: 'Commissaire de Justice',
    company: 'SCP Chevalier & Associés',
    address: '123 Avenue de la République, 75011 Paris',
    phone: '01 23 45 67 89',
    email: 'contact@etude-chevalier.fr',
    theme: 'light'
};

export const getSettings = () => {
    const stored = localStorage.getItem(KEYS.SETTINGS);
    return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS;
};

export const saveSettings = (settings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
};

export const getConstats = () => {
    const stored = localStorage.getItem(KEYS.CONSTATS);
    return stored ? JSON.parse(stored) : [];
};

export const saveConstat = (constat) => {
    const constats = getConstats();
    const existingIndex = constats.findIndex(c => c.id === constat.id);

    if (existingIndex >= 0) {
        constats[existingIndex] = { ...constat, updatedAt: new Date().toISOString() };
    } else {
        constats.unshift({
            ...constat,
            id: constat.id || Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            status: constat.status || 'Brouillon'
        });
    }

    localStorage.setItem(KEYS.CONSTATS, JSON.stringify(constats));
    return constat.id || constats[0].id;
};

export const deleteConstat = (id) => {
    const constats = getConstats().filter(c => c.id !== id);
    localStorage.setItem(KEYS.CONSTATS, JSON.stringify(constats));
};

export const getFullBackup = () => {
    return {
        constats: getConstats(),
        settings: getSettings(),
        backupDate: new Date().toISOString(),
        version: '1.0'
    };
};

export const restoreBackup = (jsonData) => {
    try {
        if (jsonData.constats) localStorage.setItem(KEYS.CONSTATS, JSON.stringify(jsonData.constats));
        if (jsonData.settings) localStorage.setItem(KEYS.SETTINGS, JSON.stringify(jsonData.settings));
        return true;
    } catch (e) {
        console.error("Backup restore failed", e);
        return false;
    }
};
