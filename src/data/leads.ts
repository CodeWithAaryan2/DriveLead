export type LeadStatus = 'New' | 'Contacted' | 'Interested' | 'Not Interested';
export type LeadSource = 'Facebook' | 'Google' | 'Website' | 'Event' | 'Twitter';

export interface Interaction {
  id: string;
  date: string;
  type: 'call' | 'email' | 'whatsapp' | 'note' | 'status_change' | 'system';
  description: string;
  by: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  source: LeadSource;
  carModel: string;
  status: LeadStatus;
  assignedTo: string;
  createdAt: string;
  score: number;
  notes: string[];
  interactions: Interaction[];
  followUpDate?: string;
  isDuplicate?: boolean;
}

export const salesTeam = [
  'Alex Rivera',
  'Sarah Chen',
  'Marcus Johnson',
  'Priya Patel',
  'James Wilson',
];

const carModels = [
  'Toyota Camry 2024',
  'Honda Civic 2024',
  'BMW X5 2024',
  'Mercedes C-Class',
  'Tesla Model 3',
  'Audi Q7 2024',
  'Ford Mustang GT',
  'Hyundai Tucson',
  'Kia Sportage',
  'Chevrolet Tahoe',
];

function randomDate(daysBack: number): string {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysBack));
  d.setHours(Math.floor(Math.random() * 12) + 8, Math.floor(Math.random() * 60));
  return d.toISOString();
}

function generateInteractions(status: LeadStatus, assignedTo: string): Interaction[] {
  const interactions: Interaction[] = [
    { id: '1', date: randomDate(10), type: 'system', description: 'Lead captured from marketing platform', by: 'System' },
  ];
  if (status !== 'New') {
    interactions.push(
      { id: '2', date: randomDate(7), type: 'call', description: 'Initial contact call — discussed vehicle preferences', by: assignedTo },
      { id: '3', date: randomDate(5), type: 'note', description: 'Customer is comparing with competitors. Interested in financing options.', by: assignedTo },
    );
  }
  if (status === 'Interested') {
    interactions.push(
      { id: '4', date: randomDate(3), type: 'whatsapp', description: 'Sent brochure and pricing details via WhatsApp', by: assignedTo },
      { id: '5', date: randomDate(1), type: 'status_change', description: 'Status changed to Interested', by: assignedTo },
    );
  }
  if (status === 'Not Interested') {
    interactions.push(
      { id: '4', date: randomDate(2), type: 'call', description: 'Customer decided to go with a different brand', by: assignedTo },
      { id: '5', date: randomDate(1), type: 'status_change', description: 'Status changed to Not Interested', by: assignedTo },
    );
  }
  return interactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function calcScore(source: LeadSource, status: LeadStatus): number {
  let score = 50;
  if (source === 'Google') score += 15;
  if (source === 'Website') score += 20;
  if (source === 'Facebook') score += 10;
  if (source === 'Event') score += 25;
  if (status === 'Interested') score += 20;
  if (status === 'Contacted') score += 5;
  if (status === 'Not Interested') score -= 30;
  return Math.max(0, Math.min(100, score));
}

const names = [
  'Rajesh Kumar', 'Anita Sharma', 'David Thompson', 'Emily Zhang', 'Carlos Mendez',
  'Fatima Al-Hassan', 'John Patterson', 'Mei Lin', 'Arjun Reddy', 'Sophie Martin',
  'Omar Khan', 'Jessica Brown', 'Takeshi Yamamoto', 'Lisa Anderson', 'Mohammed Ali',
  'Rachel Green', 'Vikram Singh', 'Hannah Lee', 'Daniel Garcia', 'Nadia Petrova',
  'Chris Taylor', 'Amara Okafor', 'Ryan Mitchell', 'Zara Hussain', 'Kevin O\'Brien',
];

const sources: LeadSource[] = ['Facebook', 'Google', 'Website', 'Event', 'Twitter'];
const statuses: LeadStatus[] = ['New', 'Contacted', 'Interested', 'Not Interested'];
const locations = ['New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ', 'Dallas, TX', 'San Diego, CA', 'Miami, FL'];

export const leads: Lead[] = names.map((name, i) => {
  const status = statuses[i % statuses.length];
  const source = sources[i % sources.length];
  const assignedTo = salesTeam[i % salesTeam.length];
  return {
    id: `lead-${String(i + 1).padStart(3, '0')}`,
    name,
    phone: `+1 (${String(200 + i * 3).slice(0, 3)}) ${String(5550100 + i * 17).slice(0, 3)}-${String(5550100 + i * 17).slice(3, 7)}`,
    email: name.toLowerCase().replace(/[' ]/g, '.').replace('..', '.') + '@email.com',
    location: locations[i % locations.length],
    source,
    carModel: carModels[i % carModels.length],
    status,
    assignedTo,
    createdAt: randomDate(30),
    score: calcScore(source, status),
    notes: status !== 'New' ? ['Customer prefers white or silver color', 'Budget range: $30k-$45k'] : [],
    interactions: generateInteractions(status, assignedTo),
    followUpDate: status === 'Contacted' || status === 'Interested' ? randomDate(-3) : undefined,
    isDuplicate: i === 3 || i === 15,
  };
});
