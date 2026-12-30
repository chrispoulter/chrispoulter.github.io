const themeMenu = document.getElementById('theme-menu');
const themeOptions = document.querySelectorAll('[data-theme-option]');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

let theme = 'system';

try {
    const saved = localStorage.getItem('color-theme');
    if (saved === 'light' || saved === 'dark') {
        theme = saved;
    }
} catch {}

function applyTheme() {
    const isDark =
        theme === 'dark' || (theme === 'system' && systemTheme.matches);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = isDark
        ? '#171717'
        : '#ffffff';

    for (const option of themeOptions) {
        option.setAttribute(
            'aria-pressed',
            String(option.dataset.themeOption === theme)
        );
    }

    if (themeMenu) {
        const label = theme.charAt(0).toUpperCase() + theme.slice(1);
        themeMenu
            .querySelector('summary')
            .setAttribute('aria-label', 'Colour theme: ' + label);
    }
}

if (themeMenu) {
    const trigger = themeMenu.querySelector('summary');

    for (const option of themeOptions) {
        option.addEventListener('click', () => {
            theme = option.dataset.themeOption;

            try {
                if (theme === 'system') {
                    localStorage.removeItem('color-theme');
                } else {
                    localStorage.setItem('color-theme', theme);
                }
            } catch {}

            applyTheme();
            themeMenu.open = false;
            trigger.focus();
        });
    }

    document.addEventListener('click', (event) => {
        if (themeMenu.open && !themeMenu.contains(event.target)) {
            themeMenu.open = false;
        }
    });

    themeMenu.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && themeMenu.open) {
            event.preventDefault();
            themeMenu.open = false;
            trigger.focus();
        }
    });
}

systemTheme.addEventListener('change', applyTheme);
applyTheme();
