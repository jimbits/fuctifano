// darkMode.ts - Complete version with null handling
import { Theme } from "@/types/theme.types";

// Type guard
function isValidTheme(value: string | null): value is Theme {
    return value === "light" || value === "dark";
}

// Safe system preference detection
function getSystemThemePreference(): boolean {
    try {
        const mediaQuery = window.matchMedia?.("(prefers-color-scheme: dark)");
        return mediaQuery?.matches ?? false;
    } catch (error) {
        console.warn('Error detecting system theme:', error);
        return false;
    }
}

// Theme detection with full null handling
function detectInitialTheme(): Theme {
    const savedTheme = localStorage.getItem("theme");

    if (isValidTheme(savedTheme)) {
        return savedTheme;
    }

    const systemPrefersShark = getSystemThemePreference();
    return systemPrefersShark ? 'dark' : 'light';
}

// DOM elements
const colorModeToggle = document.querySelector("#colorToggleMode");
const darkModeIcon = document.querySelector("#darkModeIcon") as SVGElement | null;
const lightModeIcon = document.querySelector("#lightModeIcon") as SVGElement | null;
const modeText = document.querySelector("#modeText") as HTMLSpanElement | null;

// Theme application
function setTheme(theme: Theme) {
    const root = document.documentElement;

    if (theme === "dark") {
        root.classList.add("dark");
        lightModeIcon?.classList.remove("hidden");
        darkModeIcon?.classList.add("hidden");
        modeText && (modeText.textContent = "light mode");
    } else {
        root.classList.remove("dark");
        lightModeIcon?.classList.add("hidden");
        darkModeIcon?.classList.remove("hidden");
        modeText && (modeText.textContent = "dark mode");
    }

    localStorage.setItem("theme", theme);
}

// Toggle function
function toggleThemeColor() {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
}

// Initialize
function initTheme() {
    const initialTheme = detectInitialTheme();
    setTheme(initialTheme);
}

// Event listeners
colorModeToggle?.addEventListener("click", toggleThemeColor);

// Start the theme system
initTheme();