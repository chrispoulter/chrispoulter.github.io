const themeSelect = document.getElementById('theme');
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
    document.querySelector('meta[name="theme-color"]').content = isDark
        ? '#171717'
        : '#ffffff';
}

if (themeSelect) {
    themeSelect.value = theme;
    themeSelect.addEventListener('change', () => {
        theme = themeSelect.value;
        try {
            if (theme === 'system') {
                localStorage.removeItem('color-theme');
            } else {
                localStorage.setItem('color-theme', theme);
            }
        } catch {}

        applyTheme();
    });
}

systemTheme.addEventListener('change', applyTheme);
applyTheme();
