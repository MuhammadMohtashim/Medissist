// SPA Navigation
function navigateTo(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Remove active state from all nav links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => link.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById(`page-${pageId}`);
    if (selectedPage) {
        selectedPage.classList.add('active');
        window.scrollTo(0, 0);
    }

    // Set active link
    const activeLink = document.getElementById(`nav-${pageId}`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Interactive Use Cases Data
const useCases = [
    {
        title: "Managing the 'Day One' Sick-Leave Influx",
        text: "When a patient requests a certificate for a minor illness, their consolidated history surfaces instantly instead of requiring a manual chart review. The doctor can quickly confirm the ailment is minor, rule out underlying complications, and move to the next patient.",
        benefit: "Saves up to 4 minutes per certificate review",
        diagramLabel: "Day One Triage Path Mapping",
        diagramSub: "Consolidated clinical validation flowchart"
    },
    {
        title: "Supporting MFAs Against Staff Shortages",
        text: "An MFA doing intake for a patient reporting a cough can instantly see whether it is an isolated incident or tied to an existing chronic condition like COPD. This allows stretched staff to prioritize acute cases correctly at the point of first contact.",
        benefit: "Reduces clinical intake triage times by 35%",
        diagramLabel: "MFA Triage Dashboard Overview",
        diagramSub: "Intake validation & patient priority queues"
    },
    {
        title: "Protecting Multimorbid Patients",
        text: "A significant share of insured patients in Germany (31.4%) manage multiple chronic conditions treated across different specialists. By surfacing a patient's full cross-specialist treatment chain in one dashboard, a GP can immediately catch potential medication interactions or redundant testing.",
        benefit: "Instantly maps multi-specialist patient treatment chains",
        diagramLabel: "Multimorbidity Interactive Timeline",
        diagramSub: "Cross-specialty diagnosis and treatment path"
    },
    {
        title: "Elderly Polypharmacy Management",
        text: "Older patients often accumulate prescriptions from multiple doctors over years. Medissist flags dangerous drug combinations that a rushed 10-minute appointment might otherwise miss, ensuring patient safety.",
        benefit: "Flags high-risk pharmaceutical interactions in 500ms",
        diagramLabel: "Polypharmacy Interaction Flagging UI",
        diagramSub: "Contraindication alerts and prescription logs"
    },
    {
        title: "Out-of-Hours & Emergency Handoffs",
        text: "When a patient arrives at an on-call service or ER with no prior relationship to the provider, the treating clinician receives the relevant slice of history instantly, mitigating dangerous information loss during care transitions.",
        benefit: "Zero-latency medical records handoff during care transition",
        diagramLabel: "On-Call Emergency Intake Display",
        diagramSub: "High-priority clinical summary extraction view"
    }
];

function switchUseCase(index) {
    // Update active class on buttons
    const buttons = document.querySelectorAll('.switcher-btn');
    buttons.forEach((btn, i) => {
        if (i === index) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update content with transition fade
    const displayContainer = document.getElementById('use-case-content');
    displayContainer.style.opacity = '0';
    displayContainer.style.transform = 'translateY(10px)';
    displayContainer.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

    setTimeout(() => {
        const item = useCases[index];
        document.getElementById('use-case-title').innerText = item.title;
        document.getElementById('use-case-text').innerText = item.text;
        document.getElementById('use-case-benefit-text').innerText = item.benefit;
        
        // Update placeholder texts
        const placeholderLabel = displayContainer.querySelector('.use-case-image .image-placeholder-label');
        const placeholderSub = displayContainer.querySelector('.use-case-image .image-placeholder-sub');
        if (placeholderLabel && placeholderSub) {
            placeholderLabel.innerText = item.diagramLabel;
            placeholderSub.innerText = item.diagramSub;
        }

        displayContainer.style.opacity = '1';
        displayContainer.style.transform = 'translateY(0)';
    }, 200);
}

// Pilot Form Submission
function handlePilotSubmit(event) {
    event.preventDefault();
    // In a production app, we would send form data via fetch.
    // For this prototype, we simulate successful registration.
    document.getElementById('pilot-form').style.display = 'none';
    document.getElementById('pilot-success').style.display = 'block';
}

function resetForm() {
    document.getElementById('pilot-form').reset();
    document.getElementById('pilot-form').style.display = 'block';
    document.getElementById('pilot-success').style.display = 'none';
}

// Dark/Light Theme Switcher
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = themeToggleBtn.querySelector('.sun-icon');
    const moonIcon = themeToggleBtn.querySelector('.moon-icon');

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('medissist-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('medissist-theme', newTheme);
        updateThemeIcons(newTheme);
    });

    function updateThemeIcons(theme) {
        if (theme === 'dark') {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    }
});
