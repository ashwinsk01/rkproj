const sentences = [
    {
        text: "Hi there. I was built by Ash. He's keeping me hostage on his laptop.",
        style: "italic-dull"
    },
    {
        text: "Ash: ahem....",
        style: "normal"
    },
    {
        text: "Let's start over.",
        style: "normal"
    },
    {
        text: "Hope your day is going great. Dude has something planned for ya.",
        style: "normal"
    },
    {
        text: "He even started listening to Hindi songs to prep. He doesn't even know how to... sigh",
        style: "italic-dull"
    },
    {
        text: "क्या फिरंगी है...",
        style: "normal"
    },
    {
        text: "Well all you gotta do now is chill and wait for an amazing day ahead.",
        style: "normal"
    },
    {
        text: "See ya soon!",
        style: "normal"
    },
    {
        text: "More updates coming soon :)",
        style: "normal"
    }
];

let currentSentence = 0;
let currentChar = 0;
let isDeleting = false;
let typingSpeed = 80;
let deletingSpeed = 40;
let pauseTime = 2000;

const typingElement = document.getElementById('typing-text');
const rsvpForm = document.getElementById('rsvp-form');

function typeWriter() {
    const current = sentences[currentSentence];
    const currentText = current.text;
    const currentStyle = current.style;

    if (isDeleting) {
        const displayText = currentText.substring(0, currentChar - 1);
        typingElement.innerHTML = `<span class="${currentStyle}">${displayText}</span><span class="cursor"></span>`;
        currentChar--;

        if (currentChar === 0) {
            isDeleting = false;
            currentSentence++;

            if (currentSentence >= sentences.length) {
                // All sentences completed, show RSVP form
                typingElement.innerHTML = '';
                rsvpForm.classList.remove('hidden');
                return;
            }

            setTimeout(typeWriter, 300);
            return;
        }

        setTimeout(typeWriter, deletingSpeed);
    } else {
        const displayText = currentText.substring(0, currentChar + 1);
        typingElement.innerHTML = `<span class="${currentStyle}">${displayText}</span><span class="cursor"></span>`;
        currentChar++;

        if (currentChar === currentText.length) {
            if (currentSentence === sentences.length - 1) {
                // Last sentence, don't delete
                setTimeout(() => {
                    typingElement.innerHTML = `<span class="${currentStyle}">${currentText}</span>`;
                    setTimeout(() => {
                        rsvpForm.classList.remove('hidden');
                    }, 800);
                }, pauseTime);
                return;
            } else {
                // Not last sentence, prepare to delete
                isDeleting = true;
                setTimeout(typeWriter, pauseTime);
                return;
            }
        }

        setTimeout(typeWriter, typingSpeed);
    }
}



let musicPlayerOpen = false;

function toggleMusic() {
    const embed = document.getElementById('spotify-embed');
    const button = document.getElementById('music-toggle');

    musicPlayerOpen = !musicPlayerOpen;

    if (musicPlayerOpen) {
        embed.classList.remove('hidden');
        button.classList.add('active');
    } else {
        embed.classList.add('hidden');
        button.classList.remove('active');
    }
}

// Start the typing animation when page loads
window.addEventListener('load', () => {
    setTimeout(typeWriter, 800);
});