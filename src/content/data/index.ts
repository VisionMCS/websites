import contacts from "./contacts.json";
import leads from "./leads.json";
import deals from "./deals.json";
import activities from "./activities.json";
import users from "./users.json";
import type {
  Activity,
  Contact,
  Deal,
  Lead,
  User,
} from "../types";

/**
 * Language-neutral entity records. Every page and component reads entities from
 * here; display copy always comes from the active locale dictionary. 语言中性实体：
 * 所有页面/组件从此处读取记录，展示文案一律来自当前语言字典。
 */
export const sharedData = {
  users: users as User[],
  contacts: contacts as Contact[],
  leads: leads as Lead[],
  deals: deals as Deal[],
  activities: activities as Activity[],
};

export const usersById = Object.fromEntries(
  sharedData.users.map((user) => [user.id, user]),
) as Record<string, User>;

export const contactsById = Object.fromEntries(
  sharedData.contacts.map((item) => [item.id, item]),
) as Record<string, Contact>;

export type SharedData = typeof sharedData;
