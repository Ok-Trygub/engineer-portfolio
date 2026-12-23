export type ContactLink = {
  id: 'email' | 'telegram' | 'linkedin' | 'github';
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export type ContactText = {
  id: 'location';
  label: string;
  value: string;
};

export type ContactChannel = ContactLink | ContactText;

export type ContactChannelId = ContactChannel['id'];
