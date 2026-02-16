
export type WritingStyle = 'modern' | 'classic' | 'scientific' | 'minimalist';

export interface Member {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  typePersonnel: 'Actif' | 'Retraité';
  service?: string;
  cotisation: string;
  status: 'pending' | 'approved';
  matricule?: string;
  dateAdhesion?: string;
}

export interface Admin {
  id: string;
  username: string;
  password?: string;
  role: 'admin' | 'superadmin';
}

export interface SiteContent {
  about: string;
  regulations: string;
  statutes: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  publishedDate: string;
  category: string;
  imageUrl?: string;
  videoUrl?: string;
  isUrgent?: boolean;
  writingStyle?: WritingStyle;
  fontSize?: 'sm' | 'base' | 'lg' | 'xl';
  fontFamily?: 'sans' | 'display' | 'mono' | 'serif';
  alignment?: 'left' | 'center' | 'justify';
}

export interface AppContextType {
  isAdmin: boolean;
  currentAdmin: Admin | null;
  login: (user: string, pass: string) => Promise<boolean>;
  logout: () => Promise<void>;
  pendingMembers: Member[];
  approvedMembers: Member[];
  siteContent: SiteContent;
  articles: Article[];
  admins: Admin[];
  approveMember: (id: string) => Promise<void>;
  rejectMember: (id: string) => Promise<void>;
  addMember: (memberData: Omit<Member, 'id' | 'status'>) => Promise<void>;
  updateMember: (updatedMember: Member) => Promise<void>;
  updateAboutContent: (newContent: string) => Promise<void>;
  updateRegulationsContent: (newContent: string) => Promise<void>;
  updateStatutesContent: (newContent: string) => Promise<void>;
  addArticle: (articleData: Omit<Article, 'id' | 'publishedDate'>) => Promise<void>;
  updateArticle: (updatedArticle: Article) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  addAdmin: (adminData: Omit<Admin, 'id'>) => void;
  updateAdmin: (updatedAdmin: Admin) => void;
  deleteAdmin: (id: string) => void;
  deleteApprovedMembers: (ids: string[]) => Promise<void>;
  isLoading?: boolean;
}

export interface Ticket {
  id: string;
  month: string;
  used: boolean;
  usedAt: string | null;
  usedLocation: string | null;
  distributor: string;
  type: 'REPAS' | 'PLUXEE';
}

export interface TicketMember {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string | null;
  matricule: string;
  service: string;
  status: string;
  qrIdentifier: string;
  tickets: Ticket[];
  pluxeeBalance: number;
  benefitGroup: 'REPAS' | 'PLUXEE';
  cotisationPaid: boolean;
  cotisationAmount: string;
  documents: any[];
  password?: string;
  dateAdhesion?: string;
  smsOptIn?: boolean;
}

export interface Partner {
  id: string;
  name: string;
}

export interface Poll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: number; }[];
  isActive: boolean;
  voterIds: string[];
}

export interface Claim {
  id: string;
  memberId: string;
  subject: string;
  message: string;
  status: 'pending' | 'resolved';
}

export interface SMSLog {
  id: string;
  recipient: string;
  message: string;
  timestamp: string;
  status: 'sent' | 'failed';
}

export interface MessageReaction {
  emoji: string;
  count: number;
  userIds: string[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isAdmin?: boolean;
  isAI?: boolean;
  reactions?: MessageReaction[];
}

export interface Conversation {
  id: string;
  name: string;
  participants: string[];
  isGroup: boolean;
  messages: ChatMessage[];
  lastActivity: string;
  unreadCount?: number;
}

export interface DistributionSession {
  id: string;
  date: string;
  month: string;
  distributor: string;
  count: number;
  type: 'REPAS' | 'PLUXEE';
  fileName?: string;
}

export interface VideoReferenceImage {
  url: string;
  role: 'reference';
}

export interface BillionMail {
  id: string;
  from: string;
  fromName: string;
  to: string;
  subject: string;
  body: string;
  timestamp: string;
  read: boolean;
  folder: 'inbox' | 'sent' | 'drafts' | 'trash' | 'documents';
  attachments?: BillionFile[];
  status: 'pending' | 'validated' | 'rejected';
  isAI?: boolean;
}

export interface BillionFile {
  name: string;
  size: number;
  type: string;
  path: string;
  lastModified?: number;
  content?: any;
}

export interface WebmailAccount {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  emailPersonnel: string;
  pass: string;
  status: 'pending' | 'active';
  role: 'user' | 'admin';
  registeredAt: string;
}

export interface PodcastOutput {
  title: string;
  summary: string;
  script: string;
  audioUrl: string;
}

export interface TicketContextType {
  ticketMembers: TicketMember[];
  partners: Partner[];
  polls: Poll[];
  claims: Claim[];
  smsLogs: SMSLog[];
  currentMember: TicketMember | null;
  conversations: Conversation[];
  distributionHistory: DistributionSession[];
  emails: BillionMail[];
  webmailAccounts: WebmailAccount[];
  addTicketMember: (member: TicketMember) => Promise<void>;
  updateTicketMember: (updatedMember: TicketMember) => Promise<void>;
  deleteTicketMember: (id: string) => Promise<void>;
  deleteTicketMembersByEmail: (emails: string[]) => void;
  bulkImportTickets: (newMembers: TicketMember[], type: 'REPAS' | 'PLUXEE', sessionInfo: { month: string, fileName: string }) => Promise<{ success: number; errors: number }>;
  triggerSMSCampaign: (message: string, recipients: string[]) => Promise<boolean>;
  sendTwilioSMS: (to: string, message: string) => Promise<boolean>;
  useTicketByQR: (qrIdentifier: string, partnerId: string) => { success: boolean; message: string };
  loginMember: (username: string, password: string) => Promise<boolean>;
  logoutMember: () => void;
  sendMessage: (convoId: string, content: string, isAI?: boolean) => void;
  addReaction: (convoId: string, messageId: string, emoji: string) => void;
  startDirectMessage: (otherId: string) => string;
  markConversationAsRead: (id: string) => void;
  sendBillionMail: (mailData: Omit<BillionMail, 'id' | 'timestamp' | 'status' | 'read' | 'folder'>) => void;
  validateBillionMail: (id: string, status: 'validated' | 'rejected') => void;
  resetMemberPassword: (memberId: string) => string | null;
  askGemini: (prompt: string, config?: any) => Promise<string>;
  generateAIImage: (prompt: string, size: '1K' | '2K' | '4K') => Promise<string>;
  editAIImage: (imagesBase64: string[], prompt: string) => Promise<string>;
  generateAIVideo: (images: VideoReferenceImage[] | null, prompt: string, config: any) => Promise<string>;
  scientificSearch: (query: string) => Promise<{ text: string; sources: any[] }>;
  analyzeMedicalImage: (imageBase64: string, prompt: string) => Promise<string>;
  generateAISpeech: (text: string, voice: string) => Promise<string>;
  generatePodcast: (prompt: string, media: { image?: string | null, video?: string | null, url?: string | null }) => Promise<PodcastOutput>;
  generateDialoguePodcast: (topic: string, charA: string, charB: string) => Promise<PodcastOutput>;
  updateMemberTicketsForMonth: (memberId: string, month: string, newTicketCount: number, distributor: string) => string;
  sendMessageToRecipients: (selection: any, subject: string, message: string, sendSMS?: boolean) => Promise<string>;
  uploadDocument: (file: File, type: string) => Promise<void>;
  payCotisation: (memberId?: string) => Promise<void>;
  createPoll: (poll: Omit<Poll, 'id'>) => Promise<void>;
  deletePoll: (id: string) => Promise<void>;
  voteInPoll: (pollId: string, optionId: string, voterId: string) => Promise<void>;
  togglePollStatus: (id: string) => Promise<void>;
  updateSMSOptIn: (memberId: string, optIn: boolean) => void;
  registerWebmail: (data: Omit<WebmailAccount, 'id' | 'status' | 'email' | 'registeredAt'>) => void;
  activateWebmail: (id: string) => Promise<boolean>;
  deleteWebmail: (id: string) => void;
  isLoading?: boolean;
}
