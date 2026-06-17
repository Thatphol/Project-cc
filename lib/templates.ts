import type { InviteTemplate } from "@/lib/types";

export const templates: InviteTemplate[] = [
  {
    id: "wedding-floral",
    name: "Soft Floral",
    category: "Wedding",
    description: "อบอุ่น นุ่มนวล เหมาะกับงานแต่งและพิธีหมั้น",
    isPremium: false,
    palette: {
      bg: "#F8F0EA",
      panel: "#FFF9F4",
      accent: "#B56A6A",
      accentAlt: "#D8A48F",
      text: "#392A2A"
    }
  },
  {
    id: "corporate-minimal",
    name: "Executive Minimal",
    category: "Corporate",
    description: "เรียบ สะอาด เหมาะกับ seminar, launch, town hall",
    isPremium: false,
    palette: {
      bg: "#F4F7FB",
      panel: "#FFFFFF",
      accent: "#1F4E79",
      accentAlt: "#6BA5C8",
      text: "#17202A"
    }
  },
  {
    id: "birthday-pop",
    name: "Birthday Pop",
    category: "Birthday",
    description: "สดใส สนุก ใช้กับวันเกิดและงานครอบครัว",
    isPremium: false,
    palette: {
      bg: "#FFF4D6",
      panel: "#FFFFFF",
      accent: "#F05D5E",
      accentAlt: "#00A6A6",
      text: "#36213E"
    }
  },
  {
    id: "party-bold",
    name: "Bold Night",
    category: "Party",
    description: "กราฟิกจัด ชัด เหมาะกับ party และ event casual",
    isPremium: false,
    palette: {
      bg: "#160F29",
      panel: "#24153F",
      accent: "#FFB703",
      accentAlt: "#FB5607",
      text: "#FFFFFF"
    }
  },
  {
    id: "general-neutral",
    name: "Quiet Neutral",
    category: "General",
    description: "กลาง ๆ สุภาพ ใช้ได้กับหลายประเภทงาน",
    isPremium: false,
    palette: {
      bg: "#E9ECEF",
      panel: "#FFFFFF",
      accent: "#3A5A40",
      accentAlt: "#A3B18A",
      text: "#1F2933"
    }
  }
];

export const defaultDraft = {
  title: "An Evening to Remember",
  hostName: "InviteCard Host",
  eventDate: "2026-08-15",
  eventTime: "18:30",
  location: "The Glass House Bangkok",
  note: "ร่วมฉลองช่วงเวลาสำคัญกับเรา แต่งกาย smart casual",
  templateId: "wedding-floral",
  slug: "an-evening-to-remember",
  status: "draft" as const
};
