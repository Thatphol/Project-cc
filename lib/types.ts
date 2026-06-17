export type Plan = "free" | "premium";
export type CardStatus = "draft" | "published";

export type TemplateCategory =
  | "Wedding"
  | "Corporate"
  | "Birthday"
  | "Party"
  | "General";

export type InviteTemplate = {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  isPremium: boolean;
  palette: {
    bg: string;
    panel: string;
    accent: string;
    accentAlt: string;
    text: string;
  };
};

export type CardDraft = {
  title: string;
  hostName: string;
  eventDate: string;
  eventTime: string;
  location: string;
  note: string;
  templateId: string;
  slug: string;
  status: CardStatus;
};

export type AppUser = {
  email: string;
  plan: Plan;
};
