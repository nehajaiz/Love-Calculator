// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
    themeToggle.textContent = document.body.classList.contains('dark-theme') ? 'Switch to Light Theme' : 'Switch to Dark Theme';
});

// Zodiac Calculation
function getZodiac(date) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Aquarius";
    if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces";
    if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries";
    if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus";
    if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini";
    if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer";
    if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo";
    if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo";
    if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra";
    if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio";
    if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius";
    return "Capricorn";
}

// Numerology Calculation for Names
function calculateNameNumerology(name) {
    const letterValues = { A:1, B:2, C:3, D:4, E:5, F:6, G:7, H:8, I:9, J:1, K:2, L:3, M:4, N:5, O:6, P:7, Q:8, R:9, S:1, T:2, U:3, V:4, W:5, X:6, Y:7, Z:8 };
    let sum = 0;
    for (let char of name.toUpperCase()) {
        if (letterValues[char]) sum += letterValues[char];
    }
    // Reduce to single digit (numerology style)
    while (sum > 9) sum = sum.toString().split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
    return sum;
}

// Birthdate Numerology
function calculateBirthNumerology(date) {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    let sum = day + month + year;
    while (sum > 9) sum = sum.toString().split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
    return sum;
}

// Zodiac Compatibility Matrix (Scores 0-100 based on astrology)
function getZodiacCompatibility(zodiac1, zodiac2) {
    const compatMatrix = {
        Aquarius: { Aquarius: 70, Pisces: 60, Aries: 50, Taurus: 40, Gemini: 90, Cancer: 30, Leo: 80, Virgo: 50, Libra: 85, Scorpio: 55, Sagittarius: 75, Capricorn: 65 },
        Pisces: { Aquarius: 60, Pisces: 70, Aries: 40, Taurus: 50, Gemini: 55, Cancer: 90, Leo: 45, Virgo: 60, Libra: 50, Scorpio: 85, Sagittarius: 40, Capricorn: 55 },
        Aries: { Aquarius: 50, Pisces: 40, Aries: 70, Taurus: 30, Gemini: 60, Cancer: 35, Leo: 95, Virgo: 25, Libra: 70, Scorpio: 50, Sagittarius: 90, Capricorn: 45 },
        Taurus: { Aquarius: 40, Pisces: 50, Aries: 30, Taurus: 70, Gemini: 35, Cancer: 80, Leo: 40, Virgo: 95, Libra: 45, Scorpio: 60, Sagittarius: 50, Capricorn: 90 },
        Gemini: { Aquarius: 90, Pisces: 55, Aries: 60, Taurus: 35, Gemini: 70, Cancer: 50, Leo: 75, Virgo: 40, Libra: 85, Scorpio: 45, Sagittarius: 80, Capricorn: 55 },
        Cancer: { Aquarius: 30, Pisces: 90, Aries: 35, Taurus: 80, Gemini: 50, Cancer: 70, Leo: 55, Virgo: 85, Libra: 60, Scorpio: 95, Sagittarius: 40, Capricorn: 75 },
        Leo: { Aquarius: 80, Pisces: 45, Aries: 95, Taurus: 40, Gemini: 75, Cancer: 55, Leo: 70, Virgo: 30, Libra: 90, Scorpio: 50, Sagittarius: 85, Capricorn: 35 },
        Virgo: { Aquarius: 50, Pisces: 60, Aries: 25, Taurus: 95, Gemini: 40, Cancer: 85, Leo: 30, Virgo: 70, Libra: 55, Scorpio: 80, Sagittarius: 45, Capricorn: 90 },
        Libra: { Aquarius: 85, Pisces: 50, Aries: 70, Taurus: 45, Gemini: 85, Cancer: 60, Leo: 90, Virgo: 55, Libra: 70, Scorpio: 75, Sagittarius: 80, Capricorn: 50 },
        Scorpio: { Aquarius: 55, Pisces: 85, Aries: 50, Taurus: 60, Gemini: 45, Cancer: 95, Leo: 50, Virgo: 80, Libra: 75, Scorpio: 70, Sagittarius: 55, Capricorn: 85 },
        Sagittarius: { Aquarius: 75, Pisces: 40, Aries: 90, Taurus: 50, Gemini: 80, Cancer: 40, Leo: 85, Virgo: 45, Libra: 80, Scorpio: 55, Sagittarius: 70, Capricorn: 60 },
        Capricorn: { Aquarius: 65, Pisces: 55, Aries: 45, Taurus: 90, Gemini: 55, Cancer: 75, Leo: 35, Virgo: 90, Libra: 50, Scorpio: 85, Sagittarius: 60, Capricorn: 70 }
    };
    return compatMatrix[zodiac1][zodiac2] || 50; // Default to 50 if not found
}

// Enhanced Compatibility Calculation
function calculateCompatibility(name1, name2, zodiac1, zodiac2, bday1, bday2) {
    // Name numerology (0-9 scale, converted to 0-100)
    const num1 = calculateNameNumerology(name1);
    const num2 = calculateNameNumerology(name2);
    const nameScore = 100 - Math.abs(num1 - num2) * 10; // Closer numbers = higher score

    // Zodiac compatibility (0-100)
    const zodiacScore = getZodiacCompatibility(zodiac1, zodiac2);

    // Birthdate numerology (0-9 scale, converted to 0-100)
    const bdayNum1 = calculateBirthNumerology(bday1);
    const bdayNum2 = calculateBirthNumerology(bday2);
    const bdayScore = 100 - Math.abs(bdayNum1 - bdayNum2) * 10;

    // Weighted average: 40% name, 40% zodiac, 20% birthdate
    let score = (nameScore * 0.4) + (zodiacScore * 0.4) + (bdayScore * 0.2);

    // Add random variance (±10%) for unpredictability
    const variance = (Math.random() - 0.5) * 20;
    score += variance;

    // Clamp to 0-100
    return Math.max(0, Math.min(100, Math.round(score)));
}

// Generate Story (unchanged)
function generateStory(name1, name2, score, zodiac1, zodiac2) {
    const stories = [
        `${name1} and ${name2}, under the stars of ${zodiac1} and ${zodiac2}, your love is a timeless tale. With ${score}% compatibility, your hearts beat as one in a dance of passion and destiny.`,
        `In the realm of ${zodiac1} and ${zodiac2}, ${name1} and ${name2} share a bond that's ${score}% perfect. Like a romantic novel, your story unfolds with endless adventures and unbreakable love.`,
        `${name1}, guided by ${zodiac1}, and ${name2}, blessed by ${zodiac2}, your ${score}% match is a symphony of souls. Together, you create magic that lights up the world.`
    ];
    return stories[Math.floor(Math.random() * stories.length)];
}

// Calculate Button
document.getElementById('calculate').addEventListener('click', () => {
    const name1 = document.getElementById('name1').value;
    const name2 = document.getElementById('name2').value;
    const bday1 = new Date(document.getElementById('bday1').value);
    const bday2 = new Date(document.getElementById('bday2').value);
    if (!name1 || !name2 || !bday1.getTime() || !bday2.getTime()) {
        alert('Please fill in all fields!');
        return;
    }
    const zodiac1 = getZodiac(bday1);
    const zodiac2 = getZodiac(bday2);
    const score = calculateCompatibility(name1, name2, zodiac1, zodiac2, bday1, bday2);
    document.getElementById('percentage').textContent = `Compatibility: ${score}%`;
    document.getElementById('zodiac').textContent = `${name1} (${zodiac1}) & ${name2} (${zodiac2})`;
    document.getElementById('story').textContent = generateStory(name1, name2, score, zodiac1, zodiac2);
    document.getElementById('result').style.display = 'block';
    document.getElementById('meter-fill').style.width = `${score}%`;
    document.getElementById('share-card').style.display = 'block';
    // Generate Canvas
    const canvas = document.getElementById('love-canvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff9a9e';
    ctx.fillRect(0, 0, 400, 300);
    ctx.fillStyle = '#333';
    ctx.font = '20px Arial';
    ctx.fillText(`Love Calculator: ${score}%`, 20, 50);
    ctx.fillText(`${name1} (${zodiac1}) ❤️ ${name2} (${zodiac2})`, 20, 100);
    ctx.fillText(document.getElementById('story').textContent.substring(0, 100) + '...', 20, 150);
});

// Download Image
document.getElementById('download').addEventListener('click', () => {
    const canvas = document.getElementById('love-canvas');
    const link = document.createElement('a');
    link.download = 'love-card.png';
    link.href = canvas.toDataURL();
    link.click();
});

// Voice Toggle
document.getElementById('voice-toggle').addEventListener('click', () => {
    const result = document.getElementById('result').textContent;
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(result);
        window.speechSynthesis.speak(utterance);
    } else {
        alert('Voice not supported in this browser.');
    }
});

// Music Toggle
const music = document.getElementById('music');
document.getElementById('music-toggle').addEventListener('click', () => {
    if (music.paused) {
        music.play();
        document.getElementById('music-toggle').textContent = 'Pause Music';
    } else {
        music.pause();
        document.getElementById('music-toggle').textContent = 'Play Mood Music';
    }
});

// Floating Hearts Animation
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤️';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDelay = Math.random() * 3 + 's';
    document.getElementById('hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}
setInterval(createHeart, 1000);