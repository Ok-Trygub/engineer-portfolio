export type NavigationId = 'home' | 'about' | 'skills' | 'projects' | 'contact';

type NavigationItem = {
  id: NavigationId;
  label: string;
};

export const navigationItems: readonly NavigationItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'What I Do' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Selected projects' },
  { id: 'contact', label: 'Contact' },
];
