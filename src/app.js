import { generateAttributes, validateCharacter } from './logic.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('hero-form');
    const resultSection = document.getElementById('result-section');
    const errorMessage = document.getElementById('error-message');
    const successMessage = document.getElementById('success-message');
    
    const displayName = document.getElementById('display-name');
    const displayClass = document.getElementById('display-class');
    const valStr = document.getElementById('val-str');
    const valDex = document.getElementById('val-dex');
    const valInt = document.getElementById('val-int');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        errorMessage.classList.add('hidden');
        successMessage.classList.add('hidden');
        resultSection.classList.add('hidden');

        const nameInput = document.getElementById('hero-name').value;
        const classInput = document.querySelector('input[name="hero-class"]:checked').value;

        const attributes = generateAttributes(classInput);
        
        const validation = validateCharacter(nameInput, attributes);

        if (!validation.valid) {
            errorMessage.textContent = validation.message;
            errorMessage.classList.remove('hidden');
            return;
        }

        animateValue(valStr, 0, attributes.str, 1000);
        animateValue(valDex, 0, attributes.dex, 1000);
        animateValue(valInt, 0, attributes.int, 1000);
        
        displayName.textContent = nameInput;
        displayClass.textContent = classInput;

        resultSection.classList.remove('hidden');
        
        setTimeout(() => {
            successMessage.classList.remove('hidden');
        }, 1000);
    });

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
