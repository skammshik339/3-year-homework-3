// const STORAGE_KEY = 'studentsData';

export const saveToLocalStorage = (students, STORAGE_KEY) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (e) {
        console.error('Ошибка при сохранении в LocalStorage:', e);
    }
};

export const loadFromLocalStorage = (STORAGE_KEY) => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error('Ошибка при загрузке из LocalStorage:', e);
        return [];
    }
};