/**
 * Content + entity contracts for the Admin Foundation + CRM template.
 * Admin Foundation + CRM 模板的内容与实体契约。
 *
 * Design rule / 设计准则:
 * - Entity records are language-neutral (stable ids, enums, amounts, dates).
 *   They live in src/content/data and never carry display copy.
 *   实体记录语言中性（稳定 id、枚举、金额、日期），存放于 src/content/data，不含展示文案。
 * - All display copy and enum → label mappings live in locales/*.json.
 *   所有展示文案与枚举→标签映射存放于 locales/*.json。
 */

export type Status = "active" | "prospect" | "archived";
export type LeadStatus = "new" | "contacted" | "qualified" | "unqualified";
export type DealStage =
  | "lead"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";
export type ActivityType = "call" | "email" | "meeting" | "task" | "note";
export type Source = "referral" | "website" | "outbound" | "event" | "partner";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}
export interface Contact {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  status: Status;
  owner: string;
  source: Source;
  tags: string[];
  createdAt: string;
  lastContact: string;
  notes: string;
}
export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  source: Source;
  status: LeadStatus;
  owner: string;
  value: number;
  score: number;
  tags: string[];
  createdAt: string;
}
export interface Deal {
  id: string;
  name: string;
  contactId: string;
  company: string;
  stage: DealStage;
  amount: number;
  owner: string;
  probability: number;
  expectedClose: string;
  createdAt: string;
}
export interface Activity {
  id: string;
  type: ActivityType;
  subject: string;
  contactId: string;
  dealId: string | null;
  owner: string;
  timestamp: string;
  done: boolean;
}

/** One sidebar navigation entry: labelKey/iconKey point into dictionaries. */
export interface NavItem {
  id: string;
  labelKey: string;
  iconKey: string;
  page: string;
  badge?: string;
  children?: NavItem[];
}
export interface NavSection {
  labelKey: string;
  items: NavItem[];
}

/**
 * A locale dictionary. Every enabled language must implement this exact shape;
 * the content test compares structures across languages.
 * 每个启用的语言必须完整实现此结构；content 测试会跨语言比对形状。
 */
export interface SiteContent {
  meta: { title: string; description: string };
  brand: { tagline: string };
  nav: {
    group: { workspace: string; sales: string; system: string };
    dashboard: string;
    contacts: string;
    leads: string;
    deals: string;
    pipeline: string;
    activities: string;
    reports: string;
    settings: string;
  };
  stageLabels: Record<DealStage, string>;
  leadStatusLabels: Record<LeadStatus, string>;
  activityTypeLabels: Record<ActivityType, string>;
  sourceLabels: Record<Source, string>;
  contactStatusLabels: Record<Status, string>;
  ui: Record<string, string>;
  pages: {
    dashboard: { title: string; description: string } & Record<string, string>;
    contacts: { title: string; description: string } & Record<string, string>;
    contact: { title: string; description: string } & Record<string, string>;
    leads: { title: string; description: string } & Record<string, string>;
    deals: { title: string; description: string } & Record<string, string>;
    pipeline: { title: string; description: string } & Record<string, string>;
    activities: { title: string; description: string } & Record<string, string>;
    reports: { title: string; description: string } & Record<string, string>;
    settings: { title: string; description: string } & Record<string, string>;
  };
}

/** Language-neutral business configuration (src/content/business.json). */
export interface BusinessConfig {
  pageSize: number;
  currency: string;
  localeDefaults: Record<string, string>;
  themePresets: string[];
  statusTones: Record<string, string>;
  stages: DealStage[];
  leadStatuses: LeadStatus[];
  activityTypes: ActivityType[];
  sources: Source[];
  demoNotice: boolean;
}

/** A detail-page entity record. 详情页实体记录。 */
export type Project = Contact;
