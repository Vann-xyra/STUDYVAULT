
export type Language = 'id' | 'en';

export type ThemeMode = 'dark' | 'light';

export interface Preferences {
	language: Language;
	theme: ThemeMode;
}

export interface PreferencesContext {
	preferences: Preferences;
	updatePreference: <K extends keyof Preferences>(
		key: K,
		value: Preferences[K]
	) => void;
}

export const PREFERENCES_KEY = Symbol('studyvault-preferences');

export const DEFAULT_PREFERENCES: Preferences = {
	language: 'id',
	theme: 'dark'
};