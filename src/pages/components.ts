import type { ComponentType } from "react";
import { Dashboard } from "./Dashboard";
import { Contacts } from "./Contacts";
import { ContactDetails } from "./ContactDetails";
import { Leads } from "./Leads";
import { Deals } from "./Deals";
import { Pipeline } from "./Pipeline";
import { Activities } from "./Activities";
import { Reports } from "./Reports";
import { Settings } from "./Settings";
export const components: Record<string, ComponentType> = {
  Dashboard,
  Contacts,
  ContactDetails,
  Leads,
  Deals,
  Pipeline,
  Activities,
  Reports,
  Settings,
};
