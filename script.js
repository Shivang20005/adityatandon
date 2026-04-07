// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation classes to elements
document.querySelectorAll('.animate').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Dynamic styles for the reveal animation
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(40px);
        transition: all 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);
// Mobile Menu Toggle
const menuToggle = document.createElement('div');
menuToggle.className = 'menu-toggle';
menuToggle.innerHTML = '<span></span><span></span><span></span>';

const navContent = document.querySelector('.nav-content');
const navLinks = document.querySelector('.nav-links');

if (navContent && navLinks) {
    navContent.appendChild(menuToggle);

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navContent.contains(e.target) && navLinks.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// Podcast Data and Randomization
const podcasts = [
    {
        id: "TfzojhBqS8Y",
        title: "BOARD EXAMS | Dark Reality",
        description: "Crucial insights for students appearing in board exams. What you shouldn't do."
    },
    {
        id: "8svLitpIjO8",
        title: "Indian Education System",
        description: "How the Indian education system is shaping the workforce of tomorrow."
    },
    {
        id: "eylqQhCuR-I",
        title: "BIG Change Needed",
        description: "A deep dive into why the Indian education system needs a fundamental shift."
    },
    {
        id: "1abK1_wtkDc",
        title: "The Creator's Journey",
        description: "Aditya Tandon shares his personal journey of building C 4 Yourself."
    },
    {
        id: "NCEOWMA7i84",
        title: "Bring Back Educated Leaders",
        description: "A bold take on the Indian education system and the need for intellectual leadership."
    },
    {
        id: "BI7FoCa17aU",
        title: "The Reality of Engineering",
        description: "Deep discussion on what it truly means to be an engineer in today's world."
    },
    {
        id: "76Zq8y9aFzY",
        title: "How India Failed Its Youth",
        description: "Examining the cracks in the system from NEET to UPSC and beyond."
    },
    {
        id: "aCA7ZfUrq0Q",
        title: "Future of Tech Education",
        description: "Exploring how technology and digital platforms are changing the way we learn."
    },
    {
        id: "GGpir0birfA",
        title: "Understanding Program Logic",
        description: "Breaking down complex coding concepts for absolute beginners."
    },
    {
        id: "9wzHkW9OaKQ",
        title: "Dark Side of AI",
        description: "Will AI Take Your Job Or Make You Smarter? 🔥 Students vs AI Explained🎙️ #39"
    },
    {
        id: "rQjlJCkxDso",
        title: "Education System Problems",
        description: "The Biggest Problems in Our Education System | TVT Voice Ep - 224."
    },
    {
        id: "ppk_4rHsxjo",
        title: "Engineering Degrees Reality",
        description: "Why Engineering Degrees Are Useless for Jobs in India | Ep 42."
    },
    {
        id: "VsUkRgX8ZzU",
        title: "90% Marks Bhi Fail? Real Truth About IIT, Coding & Indian Education",
        description: "IIT nahi mila toh kya life khatam ho jaati hai? Real truth about exams and the Indian education system."
    }
];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function renderPodcasts() {
    const grid = document.getElementById('podcast-grid');
    if (!grid) return;

    const shuffledPodcasts = shuffleArray([...podcasts]);
    grid.innerHTML = shuffledPodcasts.map(podcast => `
        <div class="card">
            <div style="aspect-ratio: 16/9; margin-bottom: 1rem; background: url('https://img.youtube.com/vi/${podcast.id}/maxresdefault.jpg') center/cover; border-radius: 0.5rem; position: relative; border: 1px solid var(--glass-border);">
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 3rem; color: rgba(255,255,255,0.8); pointer-events: none;">
                    <i class="fab fa-youtube"></i>
                </div>
            </div>
            <h3>${podcast.title}</h3>
            <p>${podcast.description}</p>
            <a href="https://youtu.be/${podcast.id}" target="_blank" class="btn-secondary" style="margin-top: 1rem; display: block; text-align: center;">Watch on YouTube</a>
        </div>
    `).join('');
}

// Initialize podcasts on load
document.addEventListener('DOMContentLoaded', renderPodcasts);
