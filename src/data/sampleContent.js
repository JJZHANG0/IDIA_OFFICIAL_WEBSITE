import { UserRound, Mail, Phone, MapPin, KeyRound, Building2, Hash, Wallet } from 'lucide-react';

// Fictional, fixed demonstration data. No detection engine or real credentials.
export const sampleEntities = [
  { id: 'name', label: 'Name', field: 'Client', value: 'Maya Chen', token: '[IDIA_NAME_A1]', Icon: UserRound },
  { id: 'email', label: 'Email', field: 'Email', value: 'maya.chen@example.com', token: '[IDIA_EMAIL_B2]', Icon: Mail },
  { id: 'phone', label: 'Phone', field: 'Phone', value: '+1 (202) 555-0147', token: '[IDIA_PHONE_C3]', Icon: Phone },
  { id: 'address', label: 'Address', field: 'Office', value: '1842 Market Street, San Francisco, CA', token: '[IDIA_ADDRESS_D4]', Icon: MapPin },
  { id: 'apiKey', label: 'API Key', field: 'Internal staging API key', value: 'sk-demo-7F92A1C4B8E6', token: '[IDIA_API_KEY_E5]', Icon: KeyRound },
];
export const handoffEntities = [
  { id: 'company', label: 'Company', field: 'Account', value: 'Wrenfield Supply Co.', token: '[IDIA_ORG_F6]', Icon: Building2 },
  { id: 'contract', label: 'Contract ID', field: 'Contract', value: 'MSA-026-1847', token: '[IDIA_REF_G7]', Icon: Hash },
  ...sampleEntities,
  { id: 'budget', label: 'Budget', field: 'Pilot budget', value: '$48,500', token: '[IDIA_AMOUNT_H8]', Icon: Wallet },
];
export const sampleFileName = 'migration-handoff-v3.pdf';
export const datasets = [
  ['accounts.csv', '3,240', '12 duplicate IDs'],
  ['orders_q3.xlsx', '18,640', 'Ready'],
  ['support.jsonl', '1,086', '6 missing owners'],
];
export const heroRequest = 'Please summarize these client onboarding notes and draft a short follow-up email.';
export const heroContext = 'The client wants the first draft ready by Friday.';
export const allSampleIds = handoffEntities.map(entity => entity.id);
