document.addEventListener('DOMContentLoaded', () => {
    // Force scroll to top on reload
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    lucide.createIcons();
    initializeScrollObserver();
    initializeTheme();
    initializeTerminal();
});

/* Theme Management */
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Check for saved theme or default to light
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }

    themeToggle.addEventListener('click', () => {
        html.classList.toggle('dark');
        if (html.classList.contains('dark')) {
            localStorage.theme = 'dark';
        } else {
            localStorage.theme = 'light';
        }
        // Update icons
        lucide.createIcons();
    });
}

/* Terminal Interaction Business Logic */
const TERMINAL_COMMANDS = {
    help: "Available commands: summary, engineering, reliability, experience, contact, clear",
    summary: "Engineering Leader with over a decade of experience in distributed systems, AI, and high-scale reliability. Specialized in building the future of commerce at scale.",
    engineering: "Deep expertise in core platform systems, distributed architecture, and automated reconciliation at billion-dollar scale.",
    reliability: "Focused on 'Operational Excellence' - implementing SLOs, distributed tracing, and self-healing infrastructure to ensure maximum uptime.",
    experience: "Leadership roles at high-scale commerce and enterprise platforms. See full timeline below.",
    contact: "Best reached at contact@kvishalv.com or LinkedIn. Let's talk scale.",
    clear: ""
};

function initializeTerminal() {
    const input = document.getElementById('terminal-input');
    const history = document.getElementById('terminal-history');
    const container = document.getElementById('terminal-container');

    if (!input || !history) return;

    // Maintain focus on the terminal when clicking anywhere in the container
    container.addEventListener('click', () => input.focus());

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = input.value.toLowerCase().trim();
            input.value = '';

            if (cmd === '') return;

            // Add command to history
            const userLine = document.createElement('p');
            userLine.innerHTML = `<span class="text-primary font-bold">$</span> ${cmd}`;
            history.appendChild(userLine);

            // Handle response
            if (cmd === 'clear') {
                history.innerHTML = `
                    <p>Welcome! Loading available context...</p>
                    <p>$ help</p>
                    <p>Available commands: <span class="text-gray-300 dark:text-zinc-500">summary, engineering, reliability, experience, contact, clear</span></p>
                `;
            } else if (TERMINAL_COMMANDS[cmd]) {
                const responseLine = document.createElement('p');
                responseLine.className = "text-gray-300 dark:text-gray-400 pl-4";
                responseLine.innerText = TERMINAL_COMMANDS[cmd];
                history.appendChild(responseLine);
            } else {
                const errorLine = document.createElement('p');
                errorLine.className = "text-red-400 pl-4";
                errorLine.innerText = `Command not found: ${cmd}. Type 'help' for options.`;
                history.appendChild(errorLine);
            }

            // Scroll container to bottom
            container.scrollTop = container.scrollHeight;
        }
    });
}

/* Scroll Observer for Active Navigation & Dots */
function initializeScrollObserver() {
    const sections = document.querySelectorAll('section[id]');
    const dotMarkers = document.querySelectorAll('.dot-marker');
    const navLinks = document.querySelectorAll('header nav a[href^="#"]');

    const options = {
        threshold: 0.3,
        rootMargin: "-20% 0px -20% 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                // Update dots
                dotMarkers.forEach((dot) => {
                    dot.classList.remove('active');
                    if (dot.getAttribute('href') === `#${id}`) {
                        dot.classList.add('active');
                    }
                });

                // Update nav links
                navLinks.forEach((link) => {
                    link.classList.remove('text-primary');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('text-primary');
                    }
                });
            }
        });
    }, options);

    sections.forEach((section) => {
        observer.observe(section);
    });
}

/* Smooth internal scroll is handled by CSS scroll-smooth */
