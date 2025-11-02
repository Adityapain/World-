let currentPage = 1;
const totalPages = 5;

function nextPage() {
    const current = document.getElementById(`page${currentPage}`);
    current.classList.remove('active');

    currentPage++;
    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    const next = document.getElementById(`page${currentPage}`);
    next.classList.add('active');
}

function goToPage(pageNumber) {
    const current = document.getElementById(`page${currentPage}`);
    current.classList.remove('active');

    currentPage = pageNumber;

    const next = document.getElementById(`page${currentPage}`);
    next.classList.add('active');
}

function answer(response) {
    if (response === 'yes') {
        goToPage(4);
        // Add confetti effect
        createConfetti();
    } else {
        goToPage(5);
    }
}

// Make the "No" button move away when hovered
function moveButton() {
    const noBtn = document.getElementById('noBtn');
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();

    // Random position within the container
    const maxX = 200;
    const maxY = 100;
    const randomX = Math.random() * maxX - maxX/2;
    const randomY = Math.random() * maxY - maxY/2;

    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;

    // Make "Yes" button bigger
    const yesBtn = document.getElementById('yesBtn');
    const currentScale = parseFloat(yesBtn.style.transform.replace('scale(', '').replace(')', '')) || 1;
    yesBtn.style.transform = `scale(${currentScale + 0.1})`;
}

// Confetti effect
function createConfetti() {
    const colors = ['#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#ffd700'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '1000';

            document.body.appendChild(confetti);

            const duration = Math.random() * 3 + 2;
            const xMovement = (Math.random() - 0.5) * 200;

            confetti.animate([
                {
                    transform: 'translateY(0px) translateX(0px) rotate(0deg)',
                    opacity: 1
                },
                {
                    transform: `translateY(${window.innerHeight}px) translateX(${xMovement}px) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }, i * 30);
    }
}
