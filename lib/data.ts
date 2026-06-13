// ─── Types ────────────────────────────────────────────────────────────────────

export interface Agent {
  id: string;
  name: string;
  phone: string;
  email: string;
  zone: string;
  totalCustomers: number;
  todayCollected: number;
  todayTarget: number;
  status: 'active' | 'inactive';
  joinDate: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  zone: string;
  agentId: string;
  joinDate: string;
  monthlyAmount: number;
  frequency: 'daily' | 'weekly' | 'monthly';
  balance: number;
  status: 'active' | 'inactive';
  totalContributions: number;
  nextPayout: string;
}

export interface Contribution {
  id: string;
  customerId: string;
  customerName: string;
  agentId: string;
  agentName: string;
  amount: number;
  date: string;
  week: string;
  status: 'paid' | 'pending' | 'overdue' | 'missed';
  note: string;
}

export interface Payout {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  scheduledDate: string;
  status: 'scheduled' | 'completed';
  paidDate?: string;
}

export interface CustomerPayout {
  id: string;
  amount: number;
  scheduledDate: string;
  paidDate?: string;
  status: 'scheduled' | 'completed';
  method: string;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  audience: 'all' | 'customer' | 'agent';
  date: string;
  read: boolean;
}

export interface Loan {
  id: string;
  customerId: string;
  customerName: string;
  principal: number;
  rate: number;
  term: number;
  monthlyPayment: number;
  totalRepayable: number;
  amountRepaid: number;
  balance: number;
  paidInstallments: number;
  status: 'active' | 'pending' | 'overdue' | 'repaid';
  issueDate: string;
  dueDate: string;
  purpose: string;
}

export interface AdminStats {
  totalCustomers: number;
  totalAgents: number;
  totalCollectedThisMonth: number;
  totalOutstandingAmount: number;
  collectionRatePercent: number;
  totalPayoutsThisMonth: number;
}

export interface MonthlyCollection {
  month: string;
  collected: number;
  pending: number;
  rate: number;
}

export interface LoanStats {
  activeCount: number;
  outstanding: number;
  pendingCount: number;
  overdueCount: number;
  overdueAmount: number;
  disbursed: number;
}

export interface AgentReport {
  date: string;
  collected: number;
  customers: number;
  status: 'submitted';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Zone {
  zone: string;
  agents: Agent[];
  customers: Customer[];
}

// ─── Agents ───────────────────────────────────────────────────────────────────

export const MOCK_AGENTS: Agent[] = [
  { id: 'A1', name: 'Ama Owusu',    phone: '0244-111-001', email: 'ama@xyz.com',   zone: 'Lapaz',    totalCustomers: 12, todayCollected: 680,  todayTarget: 900,  status: 'active',   joinDate: '2023-01-15' },
  { id: 'A2', name: 'Kofi Darko',   phone: '0244-111-002', email: 'kofi@xyz.com',  zone: 'Newtown',  totalCustomers: 9,  todayCollected: 450,  todayTarget: 600,  status: 'active',   joinDate: '2023-03-20' },
  { id: 'A3', name: 'Abena Asante', phone: '0244-111-003', email: 'abena@xyz.com', zone: 'Dansoman', totalCustomers: 14, todayCollected: 920,  todayTarget: 1000, status: 'active',   joinDate: '2022-11-10' },
  { id: 'A4', name: 'Yaw Mensah',   phone: '0244-111-004', email: 'yaw@xyz.com',   zone: 'Achimota', totalCustomers: 7,  todayCollected: 200,  todayTarget: 500,  status: 'active',   joinDate: '2023-06-01' },
  { id: 'A5', name: 'Efua Boateng', phone: '0244-111-005', email: 'efua@xyz.com',  zone: 'Madina',   totalCustomers: 11, todayCollected: 750,  todayTarget: 800,  status: 'inactive', joinDate: '2022-08-22' },
];

// ─── Customers ────────────────────────────────────────────────────────────────

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'C1',  name: 'Kwame Asante',    phone: '0201-222-001', zone: 'Lapaz',    agentId: 'A1', joinDate: '2023-02-01', monthlyAmount: 200, frequency: 'daily',   balance: 1400, status: 'active',   totalContributions: 24, nextPayout: '2025-06-30' },
  { id: 'C2',  name: 'Akosua Mensah',   phone: '0201-222-002', zone: 'Lapaz',    agentId: 'A1', joinDate: '2023-02-15', monthlyAmount: 100, frequency: 'weekly',  balance: 700,  status: 'active',   totalContributions: 20, nextPayout: '2025-07-31' },
  { id: 'C3',  name: 'Yaa Boateng',     phone: '0201-222-003', zone: 'Newtown',  agentId: 'A2', joinDate: '2023-04-10', monthlyAmount: 500, frequency: 'monthly', balance: 3500, status: 'active',   totalContributions: 18, nextPayout: '2025-06-15' },
  { id: 'C4',  name: 'Kofi Acheampong', phone: '0201-222-004', zone: 'Newtown',  agentId: 'A2', joinDate: '2023-05-20', monthlyAmount: 50,  frequency: 'daily',   balance: 350,  status: 'active',   totalContributions: 15, nextPayout: '2025-08-31' },
  { id: 'C5',  name: 'Abena Frimpong',  phone: '0201-222-005', zone: 'Dansoman', agentId: 'A3', joinDate: '2022-12-01', monthlyAmount: 300, frequency: 'weekly',  balance: 2100, status: 'active',   totalContributions: 29, nextPayout: '2025-06-01' },
  { id: 'C6',  name: 'Nana Adjei',      phone: '0201-222-006', zone: 'Dansoman', agentId: 'A3', joinDate: '2023-01-10', monthlyAmount: 200, frequency: 'monthly', balance: 0,    status: 'inactive', totalContributions: 10, nextPayout: '2025-09-30' },
  { id: 'C7',  name: 'Esi Amoah',       phone: '0201-222-007', zone: 'Achimota', agentId: 'A4', joinDate: '2023-07-01', monthlyAmount: 100, frequency: 'weekly',  balance: 600,  status: 'active',   totalContributions: 11, nextPayout: '2025-07-15' },
  { id: 'C8',  name: 'Kweku Baffoe',    phone: '0201-222-008', zone: 'Madina',   agentId: 'A5', joinDate: '2023-03-15', monthlyAmount: 150, frequency: 'daily',   balance: 900,  status: 'active',   totalContributions: 16, nextPayout: '2025-06-30' },
  { id: 'C9',  name: 'Adwoa Sarkodie',  phone: '0201-222-009', zone: 'Madina',   agentId: 'A5', joinDate: '2023-08-01', monthlyAmount: 200, frequency: 'monthly', balance: 800,  status: 'active',   totalContributions: 10, nextPayout: '2025-08-01' },
  { id: 'C10', name: 'Fiifi Quansah',   phone: '0201-222-010', zone: 'Lapaz',    agentId: 'A1', joinDate: '2024-01-01', monthlyAmount: 500, frequency: 'monthly', balance: 2500, status: 'active',   totalContributions: 10, nextPayout: '2025-07-01' },
];

// ─── Contributions ────────────────────────────────────────────────────────────

export const MOCK_CONTRIBUTIONS: Contribution[] = [
  { id: 'T1',  customerId: 'C1',  customerName: 'Kwame Asante',    agentId: 'A1', agentName: 'Ama Owusu',    amount: 200, date: '2025-05-26', week: 'wk21', status: 'paid',    note: '' },
  { id: 'T2',  customerId: 'C2',  customerName: 'Akosua Mensah',   agentId: 'A1', agentName: 'Ama Owusu',    amount: 100, date: '2025-05-26', week: 'wk21', status: 'paid',    note: '' },
  { id: 'T3',  customerId: 'C3',  customerName: 'Yaa Boateng',     agentId: 'A2', agentName: 'Kofi Darko',   amount: 500, date: '2025-05-25', week: 'wk21', status: 'paid',    note: '' },
  { id: 'T4',  customerId: 'C4',  customerName: 'Kofi Acheampong', agentId: 'A2', agentName: 'Kofi Darko',   amount: 50,  date: '2025-05-25', week: 'wk21', status: 'pending', note: 'Not home, will retry tomorrow' },
  { id: 'T5',  customerId: 'C5',  customerName: 'Abena Frimpong',  agentId: 'A3', agentName: 'Abena Asante', amount: 300, date: '2025-05-24', week: 'wk21', status: 'paid',    note: '' },
  { id: 'T6',  customerId: 'C6',  customerName: 'Nana Adjei',      agentId: 'A3', agentName: 'Abena Asante', amount: 200, date: '2025-05-24', week: 'wk21', status: 'overdue', note: '3 weeks overdue' },
  { id: 'T7',  customerId: 'C7',  customerName: 'Esi Amoah',       agentId: 'A4', agentName: 'Yaw Mensah',   amount: 100, date: '2025-05-23', week: 'wk21', status: 'pending', note: '' },
  { id: 'T8',  customerId: 'C8',  customerName: 'Kweku Baffoe',    agentId: 'A5', agentName: 'Efua Boateng', amount: 150, date: '2025-05-23', week: 'wk21', status: 'paid',    note: '' },
  { id: 'T9',  customerId: 'C9',  customerName: 'Adwoa Sarkodie',  agentId: 'A5', agentName: 'Efua Boateng', amount: 200, date: '2025-05-22', week: 'wk21', status: 'paid',    note: '' },
  { id: 'T10', customerId: 'C10', customerName: 'Fiifi Quansah',   agentId: 'A1', agentName: 'Ama Owusu',    amount: 500, date: '2025-05-22', week: 'wk21', status: 'overdue', note: 'Phone off' },
  { id: 'T11', customerId: 'C1',  customerName: 'Kwame Asante',    agentId: 'A1', agentName: 'Ama Owusu',    amount: 200, date: '2025-05-19', week: 'wk20', status: 'paid',    note: '' },
  { id: 'T12', customerId: 'C2',  customerName: 'Akosua Mensah',   agentId: 'A1', agentName: 'Ama Owusu',    amount: 100, date: '2025-05-19', week: 'wk20', status: 'paid',    note: '' },
  { id: 'T13', customerId: 'C3',  customerName: 'Yaa Boateng',     agentId: 'A2', agentName: 'Kofi Darko',   amount: 500, date: '2025-05-18', week: 'wk20', status: 'paid',    note: '' },
  { id: 'T14', customerId: 'C5',  customerName: 'Abena Frimpong',  agentId: 'A3', agentName: 'Abena Asante', amount: 300, date: '2025-05-17', week: 'wk20', status: 'missed',  note: 'Could not reach customer' },
  { id: 'T15', customerId: 'C8',  customerName: 'Kweku Baffoe',    agentId: 'A5', agentName: 'Efua Boateng', amount: 150, date: '2025-05-16', week: 'wk20', status: 'paid',    note: '' },
  { id: 'T16', customerId: 'C1',  customerName: 'Kwame Asante',    agentId: 'A1', agentName: 'Ama Owusu',    amount: 200, date: '2025-05-12', week: 'wk19', status: 'paid',    note: '' },
  { id: 'T17', customerId: 'C3',  customerName: 'Yaa Boateng',     agentId: 'A2', agentName: 'Kofi Darko',   amount: 500, date: '2025-05-11', week: 'wk19', status: 'paid',    note: '' },
  { id: 'T18', customerId: 'C6',  customerName: 'Nana Adjei',      agentId: 'A3', agentName: 'Abena Asante', amount: 200, date: '2025-05-10', week: 'wk19', status: 'overdue', note: '' },
  { id: 'T19', customerId: 'C9',  customerName: 'Adwoa Sarkodie',  agentId: 'A5', agentName: 'Efua Boateng', amount: 200, date: '2025-05-09', week: 'wk19', status: 'paid',    note: '' },
  { id: 'T20', customerId: 'C10', customerName: 'Fiifi Quansah',   agentId: 'A1', agentName: 'Ama Owusu',    amount: 500, date: '2025-05-08', week: 'wk19', status: 'paid',    note: '' },
];

// ─── Payouts ──────────────────────────────────────────────────────────────────

export const MOCK_PAYOUTS: Payout[] = [
  { id: 'P1', customerId: 'C5',  customerName: 'Abena Frimpong',  amount: 3600, scheduledDate: '2025-06-01', status: 'scheduled' },
  { id: 'P2', customerId: 'C3',  customerName: 'Yaa Boateng',     amount: 6000, scheduledDate: '2025-06-15', status: 'scheduled' },
  { id: 'P3', customerId: 'C1',  customerName: 'Kwame Asante',    amount: 2400, scheduledDate: '2025-06-30', status: 'scheduled' },
  { id: 'P4', customerId: 'C8',  customerName: 'Kweku Baffoe',    amount: 1800, scheduledDate: '2025-06-30', status: 'scheduled' },
  { id: 'P5', customerId: 'C2',  customerName: 'Akosua Mensah',   amount: 1200, scheduledDate: '2025-07-31', status: 'scheduled' },
  { id: 'P6', customerId: 'C7',  customerName: 'Esi Amoah',       amount: 1200, scheduledDate: '2025-07-15', status: 'scheduled' },
  { id: 'P7', customerId: 'C10', customerName: 'Fiifi Quansah',   amount: 6000, scheduledDate: '2025-05-01', status: 'completed', paidDate: '2025-05-02' },
  { id: 'P8', customerId: 'C4',  customerName: 'Kofi Acheampong', amount: 600,  scheduledDate: '2025-04-30', status: 'completed', paidDate: '2025-05-01' },
];

// ─── Notifications ────────────────────────────────────────────────────────────

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  { id: 'N1', title: 'System Maintenance Notice',     body: 'The system will undergo maintenance on Saturday 31 May from 11 PM to 2 AM. Please complete all transactions before this window.',  audience: 'all',      date: '2025-05-27', read: false },
  { id: 'N2', title: 'June Payout Schedule Released', body: 'June payouts have been scheduled. Log in to view your payout date and confirm your preferred payment method.',                     audience: 'customer', date: '2025-05-25', read: false },
  { id: 'N3', title: 'New Collection Zone — Spintex', body: 'Agents operating in Accra Central will now also cover the Spintex corridor. Updated route maps have been shared via email.',       audience: 'agent',    date: '2025-05-20', read: true  },
  { id: 'N4', title: 'Weekly Collection Reminder',    body: 'This is a reminder that weekly collections are due. Please visit all assigned customers and record payments in the system today.',  audience: 'agent',    date: '2025-05-19', read: true  },
  { id: 'N5', title: 'Welcome to XYZ Susu!',          body: 'Thank you for joining XYZ Susu Limited. Your savings journey starts now. Make your first contribution to activate your account.',  audience: 'customer', date: '2025-01-01', read: true  },
];

// ─── Admin Stats ──────────────────────────────────────────────────────────────

export const ADMIN_STATS: AdminStats = {
  totalCustomers: 10,
  totalAgents: 5,
  totalCollectedThisMonth: 24500,
  totalOutstandingAmount: 3200,
  collectionRatePercent: 87,
  totalPayoutsThisMonth: 6600,
};

// ─── Monthly Collections ──────────────────────────────────────────────────────

export const MONTHLY_COLLECTIONS: MonthlyCollection[] = [
  { month: 'Jan', collected: 18200, pending: 1800, rate: 91 },
  { month: 'Feb', collected: 19500, pending: 2100, rate: 90 },
  { month: 'Mar', collected: 21000, pending: 2400, rate: 90 },
  { month: 'Apr', collected: 22300, pending: 2900, rate: 88 },
  { month: 'May', collected: 24500, pending: 3200, rate: 87 },
];

// ─── Loans ────────────────────────────────────────────────────────────────────

export const LOANS: Loan[] = [
  { id: 'L1', customerId: 'C1',  customerName: 'Kwame Asante',    principal: 2000, rate: 10, term: 6, monthlyPayment: 366.67, totalRepayable: 2200, amountRepaid: 1466.68, balance: 733.32,  paidInstallments: 4, status: 'active',  issueDate: '2025-01-20', dueDate: '2025-07-20', purpose: 'Business expansion' },
  { id: 'L2', customerId: 'C3',  customerName: 'Yaa Boateng',     principal: 5000, rate: 10, term: 6, monthlyPayment: 916.67, totalRepayable: 5500, amountRepaid: 3666.68, balance: 1833.32, paidInstallments: 4, status: 'active',  issueDate: '2025-02-15', dueDate: '2025-08-15', purpose: 'Shop inventory' },
  { id: 'L3', customerId: 'C5',  customerName: 'Abena Frimpong',  principal: 3000, rate: 10, term: 4, monthlyPayment: 825,    totalRepayable: 3300, amountRepaid: 1650,    balance: 1650,    paidInstallments: 2, status: 'active',  issueDate: '2025-04-01', dueDate: '2025-08-01', purpose: 'School fees' },
  { id: 'L4', customerId: 'C2',  customerName: 'Akosua Mensah',   principal: 800,  rate: 10, term: 3, monthlyPayment: 293.33, totalRepayable: 880,  amountRepaid: 0,       balance: 880,     paidInstallments: 0, status: 'pending', issueDate: '2025-05-22', dueDate: '',           purpose: 'Medical bills' },
  { id: 'L5', customerId: 'C8',  customerName: 'Kweku Baffoe',    principal: 1500, rate: 10, term: 3, monthlyPayment: 550,    totalRepayable: 1650, amountRepaid: 550,     balance: 1100,    paidInstallments: 1, status: 'overdue', issueDate: '2025-02-01', dueDate: '2025-05-01', purpose: 'Equipment purchase' },
  { id: 'L6', customerId: 'C10', customerName: 'Fiifi Quansah',   principal: 4000, rate: 10, term: 6, monthlyPayment: 733.33, totalRepayable: 4400, amountRepaid: 4400,    balance: 0,       paidInstallments: 6, status: 'repaid',  issueDate: '2024-09-01', dueDate: '2025-03-01', purpose: 'Trade goods' },
  { id: 'L7', customerId: 'C1',  customerName: 'Kwame Asante',    principal: 1200, rate: 10, term: 6, monthlyPayment: 220,    totalRepayable: 1320, amountRepaid: 1320,    balance: 0,       paidInstallments: 6, status: 'repaid',  issueDate: '2024-06-01', dueDate: '2024-12-01', purpose: 'Home repair' },
];

// active(L1,L2,L3) + overdue(L5) balances; disbursed = 2025 loans principal sum
export const LOAN_STATS: LoanStats = {
  activeCount: 3,
  outstanding: 5316.64,
  pendingCount: 1,
  overdueCount: 1,
  overdueAmount: 1100,
  disbursed: 12300,
};

// ─── Customer-specific data (C1 — Kwame Asante) ───────────────────────────────

export const CUST_PAYOUTS: CustomerPayout[] = [
  { id: 'P3',  amount: 2400, scheduledDate: '2025-06-30',                              status: 'scheduled', method: 'Mobile Money' },
  { id: 'PC1', amount: 2400, scheduledDate: '2024-12-30', paidDate: '2024-12-30',      status: 'completed', method: 'Mobile Money' },
  { id: 'PC2', amount: 1800, scheduledDate: '2024-06-30', paidDate: '2024-07-01',      status: 'completed', method: 'Cash' },
];

export const CUST_2025: Contribution[] = [
  { id: 'TC21', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-05-26', week: 'wk21', status: 'paid',   note: '' },
  { id: 'TC20', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-05-19', week: 'wk20', status: 'paid',   note: '' },
  { id: 'TC19', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-05-12', week: 'wk19', status: 'paid',   note: '' },
  { id: 'TC18', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-05-05', week: 'wk18', status: 'paid',   note: '' },
  { id: 'TC17', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-04-28', week: 'wk17', status: 'paid',   note: '' },
  { id: 'TC16', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-04-21', week: 'wk16', status: 'paid',   note: '' },
  { id: 'TC15', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-04-14', week: 'wk15', status: 'paid',   note: '' },
  { id: 'TC14', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-04-07', week: 'wk14', status: 'missed', note: '' },
  { id: 'TC13', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-03-31', week: 'wk13', status: 'paid',   note: '' },
  { id: 'TC12', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2025-03-24', week: 'wk12', status: 'paid',   note: '' },
];

export const CUST_2024: Contribution[] = [
  { id: 'TC24_1',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-12-02', week: 'wk49', status: 'paid',   note: '' },
  { id: 'TC24_2',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-11-25', week: 'wk48', status: 'paid',   note: '' },
  { id: 'TC24_3',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-11-18', week: 'wk47', status: 'paid',   note: '' },
  { id: 'TC24_4',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-11-11', week: 'wk46', status: 'paid',   note: '' },
  { id: 'TC24_5',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-11-04', week: 'wk45', status: 'missed', note: '' },
  { id: 'TC24_6',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-10-28', week: 'wk44', status: 'paid',   note: '' },
  { id: 'TC24_7',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-10-21', week: 'wk43', status: 'paid',   note: '' },
  { id: 'TC24_8',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-10-14', week: 'wk42', status: 'paid',   note: '' },
  { id: 'TC24_9',  customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-10-07', week: 'wk41', status: 'paid',   note: '' },
  { id: 'TC24_10', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-09-30', week: 'wk40', status: 'paid',   note: '' },
  { id: 'TC24_11', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-09-23', week: 'wk39', status: 'paid',   note: '' },
  { id: 'TC24_12', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-09-16', week: 'wk38', status: 'paid',   note: '' },
  { id: 'TC24_13', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-09-09', week: 'wk37', status: 'paid',   note: '' },
  { id: 'TC24_14', customerId: 'C1', customerName: 'Kwame Asante', agentId: 'A1', agentName: 'Ama Owusu', amount: 200, date: '2024-09-02', week: 'wk36', status: 'paid',   note: '' },
];

// ─── Agent reports ────────────────────────────────────────────────────────────

export const PAST_REPORTS: AgentReport[] = [
  { date: '2025-05-28', collected: 680, customers: 3, status: 'submitted' },
  { date: '2025-05-21', collected: 710, customers: 4, status: 'submitted' },
  { date: '2025-05-14', collected: 650, customers: 3, status: 'submitted' },
  { date: '2025-05-07', collected: 700, customers: 3, status: 'submitted' },
  { date: '2025-04-30', collected: 580, customers: 3, status: 'submitted' },
];

// ─── FAQ by role ──────────────────────────────────────────────────────────────

export const FAQ_BY_ROLE: Record<'admin' | 'agent' | 'customer', FaqItem[]> = {
  admin: [
    {
      question: 'How do I add a new agent?',
      answer: 'Go to Admin → Agents and click "Add Agent". Fill in the agent\'s name, phone number, email, and assign them a collection zone. The agent will receive login credentials via email.',
    },
    {
      question: 'How do I view monthly collection reports?',
      answer: 'Navigate to Admin → Dashboard to see high-level collection summaries and charts, or go to Admin → Reports for detailed weekly and monthly breakdowns by agent and zone.',
    },
    {
      question: 'How do I approve a loan application?',
      answer: 'Go to Admin → Loans and filter by "Pending" status. Click on the application to review the customer\'s profile and repayment capacity, then click "Approve" or "Reject" with an optional note.',
    },
    {
      question: 'How do I send a notification to all users?',
      answer: 'Visit Admin → Notifications and click "New Notification". Set the audience (All, Agents, or Customers), write a title and message body, and click "Send". Notifications appear in each user\'s inbox immediately.',
    },
  ],
  agent: [
    {
      question: 'How do I record a customer payment?',
      answer: 'On your Agent Dashboard, tap the customer\'s name under today\'s collection list. Click "Record Payment", enter the amount collected, and confirm. The payment will be logged and your daily total updated instantly.',
    },
    {
      question: 'What should I do if a customer misses a payment?',
      answer: 'Mark the contribution as "Missed" in the system and add a short note explaining the reason. The system will automatically flag the account. After three consecutive misses, the account is escalated to admin for review.',
    },
    {
      question: 'How do I submit my daily collection report?',
      answer: 'At the end of your collection day, go to Reports on your dashboard and click "Submit Daily Report". Review your total collected amount and customer count, then confirm submission. Reports cannot be edited after submission.',
    },
    {
      question: 'How do I update a customer\'s contact information?',
      answer: 'Go to Customers, search for or select the customer, and click "Edit Profile". You can update the phone number, zone, and other details. Changes take effect immediately and are logged in the audit trail.',
    },
  ],
  customer: [
    {
      question: 'When will I receive my payout?',
      answer: 'Your scheduled payout date is displayed on your Dashboard under "Next Payout". Payouts are processed within 1–2 business days of the scheduled date via your chosen method (Mobile Money or Cash).',
    },
    {
      question: 'What happens if I miss a contribution?',
      answer: 'A missed contribution is recorded in your history and may delay your scheduled payout date. Three or more consecutive missed contributions will trigger a review of your membership by the admin team.',
    },
    {
      question: 'How do I apply for a susu loan?',
      answer: 'Go to Loans on your dashboard and click "Apply for Loan". Enter the desired amount, your purpose for borrowing, and preferred repayment term. Loan eligibility is based on your contribution history and current balance.',
    },
    {
      question: 'How do I view my full contribution history?',
      answer: 'Select "Contributions" from the navigation menu to see a complete, year-by-year history of all your payments. You can filter by status (paid, missed) and download a statement for your records.',
    },
  ],
};

// ─── Zones ────────────────────────────────────────────────────────────────────

export const ZONE_REGIONS: Record<string, string[]> = {
  'Greater Accra': ['Lapaz', 'Newtown', 'Dansoman', 'Achimota', 'Madina'],
};

export function buildZones(): Zone[] {
  const zones = [...new Set(MOCK_AGENTS.map(a => a.zone))];
  return zones.map(zone => ({
    zone,
    agents:    MOCK_AGENTS.filter(a => a.zone === zone),
    customers: MOCK_CUSTOMERS.filter(c => c.zone === zone),
  }));
}
