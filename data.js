import { db } from './firebase-config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Завантаження уроків для відображення на клієнтській частині [cite: 64, 325]
export async function loadLessons() {
    const lessonsList = document.getElementById('lessons-list');
    try {
        const querySnapshot = await getDocs(collection(db, "lessons"));
        lessonsList.innerHTML = "";
        
        querySnapshot.forEach((doc) => {
            const lesson = doc.data();
            lessonsList.innerHTML += `
                <div style="border: 1px solid #ddd; padding: 10px; margin: 5px;">
                    <strong>Урок: ${lesson.title}</strong><br>
                    <small>Рівень: ${lesson.level}</small>
                </div>`;
        });
    } catch (error) {
        console.error("Помилка завантаження даних:", error);
    }
}