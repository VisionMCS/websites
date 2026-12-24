import * as React from "react";
import { data } from "@/content";
import type { Activity, Contact, Deal, Lead } from "@/content/types";

/**
 * Session-scoped demo adapter. It seeds from the language-neutral dataset and
 * mutates in memory only — a refresh restores the original records. Nothing here
 * talks to a backend or persists data. 会话内演示适配器：从语言中性数据集播种，仅内存变更，
 * 刷新即重置；不接后端、不持久化。
 */
type Theme = "light" | "dark";
export interface Toast {
  id: number;
  message: string;
  tone: "default" | "success" | "danger";
}
interface CrmState {
  contacts: Contact[];
  leads: Lead[];
  deals: Deal[];
  activities: Activity[];
  theme: Theme;
  toasts: Toast[];
}

type Action =
  | { type: "upsert-deal"; deal: Deal }
  | { type: "delete-deal"; id: string }
  | { type: "move-deal"; id: string; stage: Deal["stage"] }
  | { type: "set-contact-status"; id: string; status: Contact["status"] }
  | { type: "add-contact"; contact: Contact }
  | { type: "toggle-activity"; id: string }
  | { type: "set-theme"; theme: Theme }
  | { type: "toast"; toast: Toast }
  | { type: "dismiss-toast"; id: number };

const seed: CrmState = {
  contacts: data.contacts.map((item) => ({ ...item })),
  leads: data.leads.map((item) => ({ ...item })),
  deals: data.deals.map((item) => ({ ...item })),
  activities: data.activities.map((item) => ({ ...item })),
  theme: "light",
  toasts: [],
};

function reducer(state: CrmState, action: Action): CrmState {
  switch (action.type) {
    case "upsert-deal": {
      const exists = state.deals.some((deal) => deal.id === action.deal.id);
      return {
        ...state,
        deals: exists
          ? state.deals.map((deal) => (deal.id === action.deal.id ? action.deal : deal))
          : [action.deal, ...state.deals],
      };
    }
    case "delete-deal":
      return { ...state, deals: state.deals.filter((deal) => deal.id !== action.id) };
    case "move-deal":
      return {
        ...state,
        deals: state.deals.map((deal) =>
          deal.id === action.id ? { ...deal, stage: action.stage } : deal,
        ),
      };
    case "set-contact-status":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.id ? { ...contact, status: action.status } : contact,
        ),
      };
    case "add-contact":
      return { ...state, contacts: [action.contact, ...state.contacts] };
    case "toggle-activity":
      return {
        ...state,
        activities: state.activities.map((activity) =>
          activity.id === action.id ? { ...activity, done: !activity.done } : activity,
        ),
      };
    case "set-theme":
      return { ...state, theme: action.theme };
    case "toast":
      return { ...state, toasts: [...state.toasts, action.toast] };
    case "dismiss-toast":
      return { ...state, toasts: state.toasts.filter((toast) => toast.id !== action.id) };
    default:
      return state;
  }
}

interface CrmContextValue extends CrmState {
  dispatch: React.Dispatch<Action>;
  notify: (message: string, tone?: Toast["tone"]) => void;
}

const CrmContext = React.createContext<CrmContextValue | null>(null);
let toastSeq = 0;

export function CrmProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, seed);
  const notify = React.useCallback(
    (message: string, tone: Toast["tone"] = "success") => {
      const id = ++toastSeq;
      dispatch({ type: "toast", toast: { id, message, tone } });
      window.setTimeout(() => dispatch({ type: "dismiss-toast", id }), 3600);
    },
    [],
  );
  // Theme is applied only after mount so the server-rendered HTML stays neutral.
  // 主题仅在挂载后应用，保持服务端渲染的 HTML 中性，避免水合差异。
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);
  const value = React.useMemo(
    () => ({ ...state, dispatch, notify }),
    [state, notify],
  );
  return <CrmContext.Provider value={value}>{children}</CrmContext.Provider>;
}

export function useCrm() {
  const ctx = React.useContext(CrmContext);
  if (!ctx) throw new Error("useCrm must be used inside CrmProvider");
  return ctx;
}

export type { CrmState, Action, Theme };
