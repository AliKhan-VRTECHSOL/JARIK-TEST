export type Locale = 'en' | 'fr';

export const locales: Locale[] = ['en', 'fr'];
export const defaultLocale: Locale = 'en';

export const translations = {
  en: {
    title: 'User Dashboard',
    searchPlaceholder: 'Search by name or email...',
    loading: 'Loading users...',
    error: 'Failed to load users',
    retry: 'Retry',
    previous: 'Previous',
    next: 'Next',
    noUsers: 'No users found',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    website: 'Website',
    company: 'Company',
    address: 'Address',
    page: 'Page',
    of: 'of',
  },
  fr: {
    title: 'Tableau de bord des utilisateurs',
    searchPlaceholder: 'Rechercher par nom ou email...',
    loading: 'Chargement des utilisateurs...',
    error: 'Échec du chargement des utilisateurs',
    retry: 'Réessayer',
    previous: 'Précédent',
    next: 'Suivant',
    noUsers: 'Aucun utilisateur trouvé',
    name: 'Nom',
    email: 'Email',
    phone: 'Téléphone',
    website: 'Site web',
    company: 'Entreprise',
    address: 'Adresse',
    page: 'Page',
    of: 'sur',
  },
} as const;

export function getTranslations(locale: Locale) {
  return translations[locale] || translations[defaultLocale];
}

