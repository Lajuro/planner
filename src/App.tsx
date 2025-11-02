import {
  type CSSProperties,
  type SVGProps,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import html2canvas from "html2canvas";
import "./App.css";

type Orientation = "portrait" | "landscape";

type SectionAccent = "default" | "muted" | "highlight" | "outline";

type TemplateIconName =
  | "tasks"
  | "meal"
  | "study"
  | "wellness"
  | "event"
  | "custom";
type ZoomMode = "fit" | "custom";
type SortOption = "az" | "za" | "custom-first";

type ToastType = "success" | "error" | "warning" | "info";
interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface CommandAction {
  id: string;
  label: string;
  category: string;
  keywords: string[];
  action: () => void;
  icon?: string;
}

type IconProps = SVGProps<SVGSVGElement>;

const IconBrand = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <rect x="3" y="4" width="6.4" height="16" rx="2.4" fill="#4157f5" />
    <rect x="9.2" y="2.5" width="6.4" height="19" rx="2.4" fill="#6a7bff" />
    <rect x="15.6" y="6.5" width="5.4" height="14" rx="2.2" fill="#9aa7ff" />
  </svg>
);

const IconPrint = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M7 17h10v4H7zM7 5h10v4H7z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M5 9.5A2.5 2.5 0 0 0 2.5 12v3.5A2.5 2.5 0 0 0 5 18h.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M19 18h.5a2.5 2.5 0 0 0 2.5-2.5V12A2.5 2.5 0 0 0 19.5 9.5H19"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconReset = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M6 4v5h5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.4 11A7 7 0 1 0 11 5.1"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconPortrait = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="6.5"
      y="3.5"
      width="11"
      height="17"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  </svg>
);

const IconLandscape = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="3.5"
      y="6.5"
      width="17"
      height="11"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  </svg>
);

const IconTemplate = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="4.5"
      y="4.5"
      width="15"
      height="15"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M9 4.5v15M4.5 9h15"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconRuler = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="3.5"
      y="8.5"
      width="17"
      height="7"
      rx="1.6"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M6 8.5v7M9.5 8.5v7M13 8.5v7M16.5 8.5v7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconFilter = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M4 6h16M6 11h12M10 16h4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSpark = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M12 4l1.8 4.2L18 10l-4.2 1.8L12 16l-1.8-4.2L6 10l4.2-1.8z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const IconTasks = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="4.5"
      y="4.5"
      width="15"
      height="15"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M9 9h6M9 12.5h6M9 16h4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconMeal = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M7 4.5v8.5a3 3 0 0 0 6 0V4.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M10 4.5v8.5a3 3 0 0 0 6 0V8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M5 19.5h14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconStudy = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M4.5 6.75v10.5a1.75 1.75 0 0 0 2.18 1.68l5.32-1.39 5.32 1.39A1.75 1.75 0 0 0 19.5 17.25V6.75"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M7 5L12 3l5 2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconWellness = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M12 20s-6.5-4.2-6.5-9a3.5 3.5 0 0 1 6-2.3 3.5 3.5 0 0 1 6-2.3c0 4.8-6.5 9-6.5 9z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconEvent = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="3.5"
      y="5.5"
      width="17"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M7 3.5v4M17 3.5v4M3.5 10.5h17"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <rect x="8.5" y="12.5" width="3" height="3" rx="0.8" fill="currentColor" />
  </svg>
);

const IconCustom = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M12 4.5v4M12 15.5v4M7.05 6.05l2.83 2.83M14.12 13.12l2.83 2.83M4.5 12h4M15.5 12h4M7.05 17l2.83-2.83M14.12 9.88l2.83-2.83"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconPlus = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M12 5v14M5 12h14"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const IconTrash = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M6.5 7.5h11l-.9 10.5a2 2 0 0 1-2 1.8h-5.2a2 2 0 0 1-2-1.8l-.9-10.5z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M9.5 7.5V5.8a1.8 1.8 0 0 1 1.8-1.8h1.4a1.8 1.8 0 0 1 1.8 1.8v1.7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M5 7.5h14"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconChevronDown = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M6 9l6 6 6-6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconMenu = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M4 6h16M4 12h16M4 18h16"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const IconClose = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M6 6l12 12M18 6L6 18"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const IconMoon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSun = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconHeart = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

const IconHeartFilled = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
      fill="currentColor"
    />
  </svg>
);

const IconUndo = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M3 7v6h6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 13a9 9 0 1 0 2.4-6.2L3 9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconRedo = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M21 7v6h-6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21 13a9 9 0 1 1-2.4-6.2L21 9"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconKeyboard = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="2"
      y="6"
      width="20"
      height="12"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="M7 15h10M6 10h.01M10 10h.01M14 10h.01M18 10h.01"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const IconImage = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="8.5" cy="8.5" r="2" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M20.5 15l-4.5-4.5-6 6-3-3-3.5 3.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconRestore = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M12 2v6M12 16v6M6 12H2M22 12h-4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M8 8l-4 4 4 4M16 8l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconExpand = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconCompress = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M8 3v6H2M16 21v-6h6M8 9L2 3M16 15l6 6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconHistory = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 6v6l4 2"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconSearch = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M21 21l-4.35-4.35"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const IconCommand = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M9 9V6.5A2.5 2.5 0 0 0 6.5 4 2.5 2.5 0 0 0 4 6.5V9h5zM15 15v2.5a2.5 2.5 0 0 0 2.5 2.5 2.5 2.5 0 0 0 2.5-2.5V15h-5zM15 9h5V6.5A2.5 2.5 0 0 0 17.5 4 2.5 2.5 0 0 0 15 6.5V9zM9 15H4v2.5A2.5 2.5 0 0 0 6.5 20 2.5 2.5 0 0 0 9 17.5V15z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <rect x="9" y="9" width="6" height="6" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

const IconUpload = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconDownloadAlt = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" {...props}>
    <path
      d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TemplateGlyph = ({
  name,
  className,
}: {
  name: TemplateIconName;
  className?: string;
}) => {
  switch (name) {
    case "meal":
      return <IconMeal className={className} />;
    case "study":
      return <IconStudy className={className} />;
    case "wellness":
      return <IconWellness className={className} />;
    case "event":
      return <IconEvent className={className} />;
    case "custom":
      return <IconCustom className={className} />;
    default:
      return <IconTasks className={className} />;
  }
};

interface SectionDefinition {
  id: string;
  label: string;
  description?: string;
  bulletLabels?: string[];
  lines?: number;
  accent?: SectionAccent;
  style: CSSProperties;
}

interface LayoutDefinition {
  gridTemplateColumns: string;
  gridTemplateRows: string;
  gap?: string;
  sections: SectionDefinition[];
  helperNotes?: string[];
}

interface TemplatePalette {
  accent: string;
  neutral: string;
  ink: string;
}

interface PlannerTemplate {
  id: string;
  name: string;
  description: string;
  tags: string[];
  icon: TemplateIconName;
  defaultTitle: string;
  defaultSubtitle: string;
  palette: TemplatePalette;
  layouts: Partial<Record<Orientation, LayoutDefinition>>;
  tips?: string[];
}

interface StoredPreferences {
  templateId: string;
  orientation: Orientation;
  headerTitle: string;
  subtitle: string;
  accentColor: string;
  zoomMode: ZoomMode;
  customZoom: number;
  customTemplates?: PlannerTemplate[];
  isDarkMode?: boolean;
  favoriteTemplates?: string[];
  deletedTemplates?: PlannerTemplate[];
  customTags?: string[];
  historyStack?: HistoryEntry[];
  historyIndex?: number;
}

interface HistoryEntry {
  templateId: string;
  headerTitle: string;
  subtitle: string;
  accentColor: string;
  orientation: Orientation;
  timestamp?: number;
}

const templates: PlannerTemplate[] = [
  {
    id: "weekly-essentials",
    name: "Lista semanal",
    description:
      "Visao geral da semana com espaco para prioridades e notas rapidas.",
    tags: ["tarefas", "familia", "rotina"],
    icon: "tasks",
    defaultTitle: "Lista de Afazeres",
    defaultSubtitle: "Uma semana organizada, uma mente tranquila.",
    palette: {
      accent: "#f7af8b",
      neutral: "#f6f4f2",
      ink: "#1e2933",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(3, minmax(140px, 1fr))",
        gap: "0.8rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            lines: 6,
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            lines: 6,
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            lines: 6,
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "thursday",
            label: "Quinta",
            lines: 6,
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "friday",
            label: "Sexta",
            lines: 6,
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "saturday",
            label: "Sabado",
            accent: "highlight",
            lines: 6,
            style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
          },
          {
            id: "sunday",
            label: "Domingo",
            accent: "highlight",
            lines: 6,
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "notes",
            label: "Notas gerais",
            lines: 6,
            accent: "muted",
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "shopping",
            label: "Compras / lembrar",
            lines: 6,
            accent: "outline",
            style: { gridColumn: "3 / 4", gridRow: "3 / 4" },
          },
        ],
        helperNotes: [
          "Dica: reserve alguns minutos no domingo para revisar a semana seguinte.",
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(2, minmax(180px, 1fr)) minmax(110px, 0.6fr)",
        gap: "0.7rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            lines: 7,
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            lines: 7,
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            lines: 7,
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "thursday",
            label: "Quinta",
            lines: 7,
            style: { gridColumn: "4 / 5", gridRow: "1 / 2" },
          },
          {
            id: "friday",
            label: "Sexta",
            lines: 7,
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "saturday",
            label: "Sabado",
            accent: "highlight",
            lines: 7,
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "sunday",
            label: "Domingo",
            accent: "highlight",
            lines: 7,
            style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
          },
          {
            id: "notes",
            label: "Notas / lembretes",
            lines: 7,
            accent: "muted",
            style: { gridColumn: "4 / 5", gridRow: "2 / 3" },
          },
          {
            id: "focus",
            label: "Top 3 prioridades",
            lines: 3,
            accent: "outline",
            style: { gridColumn: "1 / span 2", gridRow: "3 / 4" },
          },
          {
            id: "shopping",
            label: "Compras / lembrar",
            lines: 3,
            style: { gridColumn: "3 / span 2", gridRow: "3 / 4" },
          },
        ],
        helperNotes: [
          "Use marcadores de cor para diferenciar compromissos pessoais, trabalho e familia.",
        ],
      },
    },
    tips: [
      "Defina ate tres prioridades para manter o foco.",
      "Reserve espaco para pequenas vitorias ou gratidoes.",
    ],
  },
  {
    id: "weekly-minimal",
    name: "Minimalista semanal",
    description:
      "Layout limpo com foco em prioridades diarias, checklist e notas livres.",
    tags: ["tarefas", "minimalista", "organizado"],
    icon: "tasks",
    defaultTitle: "Semana Essencial",
    defaultSubtitle: "Menos distracoes, mais foco.",
    palette: {
      accent: "#8ba2ff",
      neutral: "#f5f7fd",
      ink: "#1c2233",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "repeat(2, 1fr)",
        gridTemplateRows: "repeat(4, minmax(140px, 1fr)) minmax(140px, 0.8fr)",
        gap: "0.7rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            lines: 6,
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            lines: 6,
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            lines: 6,
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "thursday",
            label: "Quinta",
            lines: 6,
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "friday",
            label: "Sexta",
            lines: 6,
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "weekend",
            label: "Fim de semana",
            lines: 6,
            accent: "highlight",
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "top3",
            label: "Top 3 objetivos",
            lines: 3,
            accent: "outline",
            style: { gridColumn: "1 / 2", gridRow: "4 / 5" },
          },
          {
            id: "checklist",
            label: "Checklist da semana",
            bulletLabels: ["✔", "✔", "✔", "✔", "✔", "✔"],
            accent: "muted",
            style: { gridColumn: "2 / 3", gridRow: "4 / 5" },
          },
          {
            id: "notes",
            label: "Notas soltas",
            lines: 6,
            style: { gridColumn: "1 / span 2", gridRow: "5 / 6" },
          },
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(3, minmax(150px, 1fr))",
        gap: "0.7rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            lines: 5,
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            lines: 5,
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            lines: 5,
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "thursday",
            label: "Quinta",
            lines: 5,
            style: { gridColumn: "4 / 5", gridRow: "1 / 2" },
          },
          {
            id: "friday",
            label: "Sexta",
            lines: 5,
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "weekend",
            label: "Fim de semana",
            lines: 5,
            accent: "highlight",
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "focus",
            label: "Foco da semana",
            lines: 3,
            accent: "outline",
            style: { gridColumn: "3 / 5", gridRow: "2 / 3" },
          },
          {
            id: "habit",
            label: "Habitos chave",
            bulletLabels: ["Mover", "Ler", "Descansar", "Social"],
            accent: "muted",
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "notes",
            label: "Notas livres",
            lines: 4,
            style: { gridColumn: "2 / 5", gridRow: "3 / 4" },
          },
        ],
      },
    },
    tips: [
      "Evite sobrecarregar cada dia; deixe espaco para imprevistos.",
      "Use a area de Top 3 para metas mensuraveis.",
    ],
  },
  {
    id: "meal-planner",
    name: "Cardapio da semana",
    description:
      "Planejamento de refeicoes com lista de compras e preparos antecipados.",
    tags: ["refeicoes", "familia", "rotina alimentar"],
    icon: "meal",
    defaultTitle: "Cardapio da Semana",
    defaultSubtitle: "Planeje os pratos, ganhe tempo na cozinha.",
    palette: {
      accent: "#9dd38b",
      neutral: "#f3f6f1",
      ink: "#1b2a23",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "repeat(2, 1fr)",
        gridTemplateRows: "repeat(4, minmax(140px, 1fr))",
        gap: "0.75rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Cafe da manha", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Cafe da manha", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Cafe da manha", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Cafe da manha", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Cafe da manha", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "saturday",
            label: "Sabado",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Snacks"],
            accent: "highlight",
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "sunday",
            label: "Domingo",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Sobremesa"],
            accent: "highlight",
            style: { gridColumn: "1 / 2", gridRow: "4 / 5" },
          },
          {
            id: "groceries",
            label: "Lista de compras",
            lines: 10,
            accent: "outline",
            style: { gridColumn: "2 / 3", gridRow: "4 / 5" },
          },
        ],
        helperNotes: [
          "Aproveite o domingo para revisar ingredientes e congelar preparos chave.",
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(2, minmax(160px, 1fr)) minmax(120px, 0.8fr)",
        gap: "0.7rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "4 / 5", gridRow: "1 / 2" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Lanches"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "saturday",
            label: "Sabado",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Snacks"],
            accent: "highlight",
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "sunday",
            label: "Domingo",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Sobremesa"],
            accent: "highlight",
            style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
          },
          {
            id: "groceries",
            label: "Lista de compras",
            lines: 8,
            accent: "outline",
            style: { gridColumn: "4 / 5", gridRow: "2 / 3" },
          },
          {
            id: "prep",
            label: "Preparos antecipados",
            lines: 4,
            accent: "muted",
            style: { gridColumn: "1 / span 4", gridRow: "3 / 4" },
          },
        ],
        helperNotes: [
          "Monte uma lista de compras rapida diretamente na ultima coluna.",
        ],
      },
    },
    tips: [
      "Agrupe receitas por ingrediente para otimizar compras.",
      "Separe um dia para preparar bases (molhos, graos, legumes).",
    ],
  },
  {
    id: "meal-batch",
    name: "Batch cooking semanal",
    description:
      "Organize preparos antecipados, freezer e lista de compras por categorias.",
    tags: ["refeicoes", "batch cooking", "organizacao"],
    icon: "meal",
    defaultTitle: "Batch Cooking da Semana",
    defaultSubtitle: "Cozinhe uma vez, aproveite a semana inteira.",
    palette: {
      accent: "#f5b971",
      neutral: "#fdf6ec",
      ink: "#332314",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "repeat(2, 1fr)",
        gridTemplateRows: "repeat(3, minmax(150px, 1fr)) minmax(140px, 0.8fr)",
        gap: "0.8rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Snacks"],
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Snacks"],
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Snacks"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Snacks"],
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Snacks"],
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "weekend",
            label: "Fim de semana",
            accent: "highlight",
            bulletLabels: ["Cafe", "Almoco", "Jantar", "Doces"],
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "batch",
            label: "Preparar antecipado",
            lines: 6,
            accent: "outline",
            style: { gridColumn: "1 / 2", gridRow: "4 / 5" },
          },
          {
            id: "freezer",
            label: "Freezer / congelados",
            lines: 6,
            accent: "muted",
            style: { gridColumn: "2 / 3", gridRow: "4 / 5" },
          },
        ],
        helperNotes: [
          "Separe um dia para cozinhar em lote e etiquetar os recipientes.",
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(5, 1fr)",
        gridTemplateRows: "minmax(160px, 1fr) minmax(130px, 0.7fr)",
        gap: "0.7rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Cafe", "Almoco", "Jantar"],
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Cafe", "Almoco", "Jantar"],
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Cafe", "Almoco", "Jantar"],
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Cafe", "Almoco", "Jantar"],
            style: { gridColumn: "4 / 5", gridRow: "1 / 2" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Cafe", "Almoco", "Jantar"],
            style: { gridColumn: "5 / 6", gridRow: "1 / 2" },
          },
          {
            id: "weekend",
            label: "Fim de semana",
            accent: "highlight",
            bulletLabels: ["Sabado", "Domingo", "Sobremesa"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "groceries",
            label: "Lista inteligente",
            bulletLabels: ["Hortifruti", "Proteinas", "Secos", "Extras"],
            accent: "outline",
            style: { gridColumn: "2 / 4", gridRow: "2 / 3" },
          },
          {
            id: "prep",
            label: "Mis en place",
            lines: 4,
            style: { gridColumn: "4 / 6", gridRow: "2 / 3" },
          },
        ],
        helperNotes: [
          "Use codigos de cores para sinalizar itens que precisam ser consumidos primeiro.",
        ],
      },
    },
    tips: [
      "Agrupe receitas com base em tecnicas parecidas para otimizar o tempo de preparo.",
      "Deixe uma coluna para revisitar o estoque da despensa antes de comprar novamente.",
    ],
  },
  {
    id: "study-planner",
    name: "Planejamento de estudos",
    description:
      "Organize materias, metas semanais e blocos de estudo com revisao.",
    tags: ["estudos", "metas", "revisao"],
    icon: "study",
    defaultTitle: "Planejamento de Estudos",
    defaultSubtitle: "Transforme horas de estudo em progresso real.",
    palette: {
      accent: "#7aa7ff",
      neutral: "#f2f4fb",
      ink: "#1b2333",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "1.1fr 1fr 1fr",
        gridTemplateRows: "minmax(150px, 0.8fr) repeat(2, minmax(150px, 1fr))",
        gap: "0.8rem",
        sections: [
          {
            id: "goals",
            label: "Objetivos da semana",
            lines: 5,
            accent: "outline",
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "habits",
            label: "Habitos de apoio",
            bulletLabels: ["Sono", "Exercicio", "Hidratacao", "Alimentacao"],
            accent: "muted",
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "notes",
            label: "Notas rapidas",
            lines: 4,
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "weekend",
            label: "Fim de semana",
            bulletLabels: ["Sabado", "Domingo", "Revisao"],
            accent: "highlight",
            style: { gridColumn: "3 / 4", gridRow: "3 / 4" },
          },
        ],
        helperNotes: [
          "Inclua revisoes curtas ao final de cada bloco para consolidar.",
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(5, 1fr)",
        gridTemplateRows:
          "minmax(120px, 0.7fr) minmax(170px, 1fr) minmax(140px, 0.8fr)",
        gap: "0.7rem",
        sections: [
          {
            id: "goals",
            label: "Objetivos da semana",
            lines: 4,
            accent: "outline",
            style: { gridColumn: "1 / span 2", gridRow: "1 / 2" },
          },
          {
            id: "resources",
            label: "Materiais / referencias",
            lines: 4,
            accent: "muted",
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "habits",
            label: "Habitos",
            bulletLabels: ["Sono", "Treino", "Alongar", "Pausas"],
            style: { gridColumn: "4 / 5", gridRow: "1 / 2" },
          },
          {
            id: "notes",
            label: "Notas rapidas",
            lines: 4,
            style: { gridColumn: "5 / 6", gridRow: "1 / 2" },
          },
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "4 / 5", gridRow: "2 / 3" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "5 / 6", gridRow: "2 / 3" },
          },
          {
            id: "weekend",
            label: "Fim de semana",
            bulletLabels: ["Sabado", "Domingo", "Revisao"],
            accent: "highlight",
            style: { gridColumn: "1 / span 2", gridRow: "3 / 4" },
          },
          {
            id: "checkpoints",
            label: "Checkpoints / avaliacao",
            lines: 3,
            accent: "outline",
            style: { gridColumn: "3 / span 3", gridRow: "3 / 4" },
          },
        ],
        helperNotes: [
          "Use o quadro de checkpoints para registrar simulados ou entregas.",
        ],
      },
    },
    tips: [
      "Separe blocos curtos para revisao ativa.",
      "Adicione um pequeno resumo do que foi aprendido diariamente.",
    ],
  },
  {
    id: "study-sprint",
    name: "Sprint de estudos",
    description:
      "Planejamento intenso com sprints diarios, revisao rapida e rastreamento de progresso.",
    tags: ["estudos", "intenso", "sprint"],
    icon: "study",
    defaultTitle: "Sprint de Estudos",
    defaultSubtitle: "Ritmo acelerado para metas ousadas.",
    palette: {
      accent: "#9f7aea",
      neutral: "#f4f1fb",
      ink: "#221537",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "repeat(3, 1fr)",
        gridTemplateRows: "repeat(2, minmax(150px, 1fr)) minmax(140px, 0.8fr)",
        gap: "0.75rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Sprint 1", "Sprint 2", "Revisao"],
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Sprint 1", "Sprint 2", "Revisao"],
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Sprint 1", "Sprint 2", "Revisao"],
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Sprint 1", "Sprint 2", "Revisao"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Sprint 1", "Sprint 2", "Revisao"],
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "weekend",
            label: "Fim de semana",
            accent: "highlight",
            bulletLabels: ["Simulado", "Revisao leve", "Descanso"],
            style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
          },
          {
            id: "progress",
            label: "Progresso (0-100%)",
            lines: 4,
            accent: "outline",
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "victories",
            label: "Pequenas vitorias",
            lines: 4,
            accent: "muted",
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "next",
            label: "Proxima semana",
            lines: 4,
            style: { gridColumn: "3 / 4", gridRow: "3 / 4" },
          },
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(5, 1fr)",
        gridTemplateRows: "minmax(140px, 0.8fr) minmax(170px, 1fr)",
        gap: "0.7rem",
        sections: [
          {
            id: "monday",
            label: "Segunda",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tuesday",
            label: "Terca",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "3 / 4", gridRow: "1 / 2" },
          },
          {
            id: "thursday",
            label: "Quinta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "4 / 5", gridRow: "1 / 2" },
          },
          {
            id: "friday",
            label: "Sexta",
            bulletLabels: ["Manha", "Tarde", "Noite"],
            style: { gridColumn: "5 / 6", gridRow: "1 / 2" },
          },
          {
            id: "weekend",
            label: "Weekend reset",
            accent: "highlight",
            bulletLabels: ["Simulado", "Revisao leve", "Pausa"],
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "activeRecall",
            label: "Active recall",
            lines: 4,
            accent: "outline",
            style: { gridColumn: "2 / 4", gridRow: "2 / 3" },
          },
          {
            id: "habits",
            label: "Habitos suporte",
            bulletLabels: ["Sono", "Alongar", "Check mental"],
            style: { gridColumn: "4 / 5", gridRow: "2 / 3" },
          },
          {
            id: "lessons",
            label: "Aprendizados",
            lines: 4,
            style: { gridColumn: "5 / 6", gridRow: "2 / 3" },
          },
        ],
      },
    },
    tips: [
      "Use cronometro para time-blocking e anote na coluna de progresso.",
      "Registre micro recompensas para manter o ritmo alto.",
    ],
  },
  {
    id: "event-planner",
    name: "Agenda de eventos",
    description:
      "Organize reuniões, tarefas, checklists e contatos importantes da semana.",
    tags: ["eventos", "equipes", "reunioes"],
    icon: "event",
    defaultTitle: "Agenda de Eventos",
    defaultSubtitle: "Coordene equipes, tarefas e logística em um só lugar.",
    palette: {
      accent: "#4dd0e1",
      neutral: "#ecfbfd",
      ink: "#10343b",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "1.1fr 0.9fr",
        gridTemplateRows: "repeat(4, minmax(140px, 1fr))",
        gap: "0.75rem",
        sections: [
          {
            id: "timeline",
            label: "Linha do tempo",
            bulletLabels: ["Manha", "Almoco", "Tarde", "Noite"],
            accent: "outline",
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "tasks",
            label: "Checklist geral",
            lines: 6,
            accent: "muted",
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "monday",
            label: "Segunda",
            lines: 5,
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "tuesday",
            label: "Terca",
            lines: 5,
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            lines: 5,
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "thursday",
            label: "Quinta",
            lines: 5,
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "friday",
            label: "Sexta",
            lines: 5,
            style: { gridColumn: "1 / 2", gridRow: "4 / 5" },
          },
          {
            id: "notes",
            label: "Notas rapidas",
            lines: 5,
            accent: "highlight",
            style: { gridColumn: "2 / 3", gridRow: "4 / 5" },
          },
        ],
        helperNotes: [
          "Mantenha telefones e contatos-chave na coluna de notas rápidas.",
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "minmax(110px, 0.7fr) repeat(2, minmax(150px, 1fr))",
        gap: "0.7rem",
        sections: [
          {
            id: "timeline",
            label: "Linha do tempo",
            bulletLabels: ["Manha", "Meio-dia", "Tarde", "Noite"],
            accent: "outline",
            style: { gridColumn: "1 / span 4", gridRow: "1 / 2" },
          },
          {
            id: "monday",
            label: "Segunda",
            lines: 4,
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "tuesday",
            label: "Terca",
            lines: 4,
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "wednesday",
            label: "Quarta",
            lines: 4,
            style: { gridColumn: "3 / 4", gridRow: "2 / 3" },
          },
          {
            id: "thursday",
            label: "Quinta",
            lines: 4,
            style: { gridColumn: "4 / 5", gridRow: "2 / 3" },
          },
          {
            id: "friday",
            label: "Sexta",
            lines: 4,
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "weekend",
            label: "Final de semana",
            accent: "highlight",
            bulletLabels: ["Sabado", "Domingo", "Observacoes"],
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "tasks",
            label: "Checklist",
            lines: 4,
            accent: "muted",
            style: { gridColumn: "3 / 4", gridRow: "3 / 4" },
          },
          {
            id: "notes",
            label: "Notas",
            lines: 4,
            style: { gridColumn: "4 / 5", gridRow: "3 / 4" },
          },
        ],
      },
    },
    tips: [
      "Use cores para distinguir reuniões internas e externas.",
      "Reserve espaço para follow-ups diários imediatamente após cada evento.",
    ],
  },
  {
    id: "wellness-tracker",
    name: "Ritual de bem-estar",
    description:
      "Acompanhe humor, energia, habitos saudaveis e momentos de gratidao.",
    tags: ["bem-estar", "habitos", "autocuidado"],
    icon: "wellness",
    defaultTitle: "Tracker de Bem-estar",
    defaultSubtitle: "Cultive habitos saudaveis com acompanhamento semanal.",
    palette: {
      accent: "#68d391",
      neutral: "#edfdf4",
      ink: "#123424",
    },
    layouts: {
      portrait: {
        gridTemplateColumns: "repeat(2, 1fr)",
        gridTemplateRows: "minmax(130px, 0.7fr) repeat(3, minmax(150px, 1fr))",
        gap: "0.75rem",
        sections: [
          {
            id: "overview",
            label: "Visao geral",
            bulletLabels: [
              "Intencao da semana",
              "Palavra-chave",
              "Auto cuidado",
            ],
            accent: "outline",
            style: { gridColumn: "1 / span 2", gridRow: "1 / 2" },
          },
          {
            id: "mood",
            label: "Humor",
            bulletLabels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"],
            accent: "muted",
            style: { gridColumn: "1 / 2", gridRow: "2 / 3" },
          },
          {
            id: "energy",
            label: "Energia",
            bulletLabels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"],
            accent: "muted",
            style: { gridColumn: "2 / 3", gridRow: "2 / 3" },
          },
          {
            id: "habits",
            label: "Habitos chave",
            bulletLabels: ["Sono", "Movimento", "Alimentacao", "Hidratacao"],
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "gratitude",
            label: "Gratidao",
            lines: 6,
            accent: "highlight",
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "notes",
            label: "Notas / insights",
            lines: 6,
            style: { gridColumn: "1 / span 2", gridRow: "4 / 5" },
          },
        ],
      },
      landscape: {
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows:
          "minmax(130px, 0.6fr) minmax(150px, 1fr) minmax(150px, 1fr)",
        gap: "0.7rem",
        sections: [
          {
            id: "overview",
            label: "Intencao",
            lines: 4,
            accent: "outline",
            style: { gridColumn: "1 / 2", gridRow: "1 / 2" },
          },
          {
            id: "focus",
            label: "Foco da semana",
            lines: 4,
            style: { gridColumn: "2 / 3", gridRow: "1 / 2" },
          },
          {
            id: "affirmation",
            label: "Afirmaçao",
            lines: 4,
            accent: "highlight",
            style: { gridColumn: "3 / 5", gridRow: "1 / 2" },
          },
          {
            id: "mood",
            label: "Humor diario",
            bulletLabels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"],
            style: { gridColumn: "1 / 3", gridRow: "2 / 3" },
          },
          {
            id: "energy",
            label: "Energia diaria",
            bulletLabels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sab", "Dom"],
            style: { gridColumn: "3 / 5", gridRow: "2 / 3" },
          },
          {
            id: "habits",
            label: "Habitos",
            bulletLabels: ["Sono", "Movimento", "Alongar", "Journal"],
            accent: "muted",
            style: { gridColumn: "1 / 2", gridRow: "3 / 4" },
          },
          {
            id: "gratitude",
            label: "Gratidao",
            lines: 4,
            style: { gridColumn: "2 / 3", gridRow: "3 / 4" },
          },
          {
            id: "selfcare",
            label: "Autocuidado",
            bulletLabels: ["Spa", "Leitura", "Conexao", "Natureza"],
            accent: "highlight",
            style: { gridColumn: "3 / 4", gridRow: "3 / 4" },
          },
          {
            id: "notes",
            label: "Reflexoes",
            lines: 4,
            style: { gridColumn: "4 / 5", gridRow: "3 / 4" },
          },
        ],
      },
    },
    tips: [
      "Defina um pequeno ritual matinal para preencher humor e energia.",
      "Observe correcao entre habitos cumpridos e estado de energia.",
    ],
  },
];

type CreatorSectionType = "notes" | "list" | "blank";

interface TemplateCreatorSection {
  id: string;
  label: string;
  type: CreatorSectionType;
  accent: SectionAccent;
  lines: number;
  bullets: string;
  description?: string;
}

interface TemplateCreatorDraft {
  id: string;
  name: string;
  description: string;
  title: string;
  subtitle: string;
  accentColor: string;
  orientation: Orientation;
  columns: number;
  sections: TemplateCreatorSection[];
}

const orientationLabels: Record<Orientation, string> = {
  portrait: "Retrato",
  landscape: "Paisagem",
};

// Paletas de cores predefinidas
const colorPalettes = [
  { name: "Azul Calmo", accent: "#6f7dff", neutral: "#f5f7fd", ink: "#1c2233" },
  { name: "Rosa Suave", accent: "#ff6b9d", neutral: "#fff5f8", ink: "#2d1b1e" },
  {
    name: "Verde Menta",
    accent: "#4ecdc4",
    neutral: "#f0fffe",
    ink: "#1a2e2c",
  },
  {
    name: "Laranja Vibrante",
    accent: "#ff8a5b",
    neutral: "#fff8f5",
    ink: "#2e1f18",
  },
  {
    name: "Roxo Profundo",
    accent: "#9b59b6",
    neutral: "#f9f5fc",
    ink: "#251a2b",
  },
  {
    name: "Amarelo Sol",
    accent: "#ffd93d",
    neutral: "#fffef5",
    ink: "#2e2a1a",
  },
  { name: "Turquesa", accent: "#3ab0c8", neutral: "#f0fbfd", ink: "#1a2729" },
  { name: "Coral", accent: "#ff7e67", neutral: "#fff7f6", ink: "#2e1f1d" },
  { name: "Lavanda", accent: "#b695c0", neutral: "#faf7fb", ink: "#261f28" },
  {
    name: "Verde Oliva",
    accent: "#a8c256",
    neutral: "#f8faf3",
    ink: "#222619",
  },
];

const MM_PER_INCH = 25.4;
const CSS_DPI = 96;
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 2;
const STORAGE_KEY = "planner-studio-preferences";

const randomId = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 8)}-${Date.now().toString(
    36
  )}`;

const mmToPx = (mm: number) => (mm / MM_PER_INCH) * CSS_DPI;
const clamp = (value: number) => Math.min(255, Math.max(0, value));
const clampZoom = (value: number) =>
  Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));

const isOrientation = (value: string): value is Orientation =>
  value === "portrait" || value === "landscape";

const isZoomMode = (value: string): value is ZoomMode =>
  value === "fit" || value === "custom";

const createSectionDraft = (index: number): TemplateCreatorSection => ({
  id: randomId("section"),
  label:
    ["Segunda", "Terca", "Quarta", "Quinta", "Sexta", "Sabado", "Domingo"][
      index
    ] ?? `Secao ${index + 1}`,
  type: "notes",
  accent: index >= 5 ? "highlight" : "default",
  lines: 6,
  bullets: "Item 1\nItem 2\nItem 3",
});

const createInitialDraft = (): TemplateCreatorDraft => ({
  id: randomId("draft"),
  name: "Template personalizado",
  description: "Monte sua propria grade de secoes personalizadas.",
  title: "Planner Personalizado",
  subtitle: "Adapte blocos, cores e informacoes.",
  accentColor: "#6f7dff",
  orientation: "portrait",
  columns: 3,
  sections: Array.from({ length: 7 }).map((_, index) =>
    createSectionDraft(index)
  ),
});

const convertDraftToTemplate = (
  draft: TemplateCreatorDraft
): PlannerTemplate => {
  const columns = Math.min(4, Math.max(1, Math.round(draft.columns)));
  const sections = draft.sections.map((section, index) => {
    const column = (index % columns) + 1;
    const row = Math.floor(index / columns) + 1;
    const style = {
      gridColumn: `${column} / ${column + 1}`,
      gridRow: `${row} / ${row + 1}`,
    };
    const base: SectionDefinition = {
      id: section.id,
      label: section.label.trim() || `Secao ${index + 1}`,
      style,
    };
    if (section.accent !== "default") {
      base.accent = section.accent;
    }
    if (section.description?.trim()) {
      base.description = section.description.trim();
    }
    if (section.type === "list") {
      const labels = section.bullets
        .split(/\r?\n/)
        .map((item) => item.trim())
        .filter(Boolean);
      if (labels.length > 0) {
        base.bulletLabels = labels;
      }
    } else if (section.type === "notes") {
      base.lines = Math.max(1, Math.min(16, Math.round(section.lines || 6)));
    }
    return base;
  });
  const rows = Math.max(1, Math.ceil(Math.max(1, sections.length) / columns));
  const layout: LayoutDefinition = {
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gridTemplateRows: `repeat(${rows}, minmax(140px, 1fr))`,
    gap: "0.75rem",
    sections,
  };

  const accent = draft.accentColor || "#6f7dff";
  const neutral = tintHex(accent, 0.85);
  const ink = shadeHex(accent, 0.6);

  return {
    id: draft.id,
    name: draft.name.trim() || "Template personalizado",
    description:
      draft.description.trim() ||
      "Template criado manualmente no Planner Studio.",
    tags: ["personalizado"],
    icon: "custom",
    defaultTitle: draft.title.trim() || "Planner Personalizado",
    defaultSubtitle: draft.subtitle,
    palette: {
      accent,
      neutral,
      ink,
    },
    layouts: {
      [draft.orientation]: layout,
    },
  };
};

const createDraftFromTemplate = (
  template: PlannerTemplate,
  preferredOrientation: Orientation,
  currentTitle: string,
  currentSubtitle: string,
  currentAccent: string
): TemplateCreatorDraft => {
  const available = getAvailableOrientations(template);
  const orientation = available.includes(preferredOrientation)
    ? preferredOrientation
    : available[0] ?? "portrait";
  const layout = template.layouts[orientation];

  const sections = layout?.sections ?? [];
  const columnCount =
    sections.reduce((max, section) => {
      const gridColumn = `${section.style?.gridColumn ?? "1"}`;
      const match = gridColumn.match(/^(\d+)/);
      const column = match ? Number.parseInt(match[1], 10) : 1;
      return Number.isFinite(column) ? Math.max(max, column) : max;
    }, 1) || 1;

  const draftSections =
    sections.length > 0
      ? sections.map((section, index) => ({
          id: section.id || randomId("section"),
          label: section.label || `Secao ${index + 1}`,
          type: section.bulletLabels?.length
            ? ("list" as CreatorSectionType)
            : section.lines
            ? ("notes" as CreatorSectionType)
            : ("blank" as CreatorSectionType),
          accent: section.accent ?? "default",
          lines: section.lines ?? 6,
          bullets: section.bulletLabels?.join("\n") ?? "",
          description: section.description,
        }))
      : Array.from({ length: 4 }).map((_, index) => createSectionDraft(index));

  return {
    id: randomId("draft"),
    name: `${template.name} (copia)`,
    description: template.description,
    title: currentTitle || template.defaultTitle,
    subtitle: currentSubtitle || template.defaultSubtitle,
    accentColor: currentAccent || template.palette.accent,
    orientation,
    columns: Math.min(4, Math.max(1, columnCount)),
    sections: draftSections,
  };
};

const defaultTemplate = templates[0];
const defaultOrientation = (
  Object.keys(defaultTemplate.layouts) as Orientation[]
).filter((key) => Boolean(defaultTemplate.layouts[key]))[0];

const getAvailableOrientations = (template: PlannerTemplate): Orientation[] =>
  (
    Object.entries(template.layouts) as [
      Orientation,
      LayoutDefinition | undefined
    ][]
  )
    .filter(([, layout]) => Boolean(layout))
    .map(([orientation]) => orientation);

const normalizeHex = (hex: string) => {
  const sanitized = hex.replace("#", "").trim();
  if (sanitized.length === 3) {
    return sanitized
      .split("")
      .map((char) => char.repeat(2))
      .join("");
  }
  return sanitized.padEnd(6, "0").slice(0, 6);
};

const tintHex = (hex: string, ratio: number) => {
  const normalized = normalizeHex(hex);
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  const newR = clamp(Math.round(r + (255 - r) * ratio));
  const newG = clamp(Math.round(g + (255 - g) * ratio));
  const newB = clamp(Math.round(b + (255 - b) * ratio));
  return `#${newR.toString(16).padStart(2, "0")}${newG
    .toString(16)
    .padStart(2, "0")}${newB.toString(16).padStart(2, "0")}`;
};

const shadeHex = (hex: string, ratio: number) => {
  const normalized = normalizeHex(hex);
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  const newR = clamp(Math.round(r * (1 - ratio)));
  const newG = clamp(Math.round(g * (1 - ratio)));
  const newB = clamp(Math.round(b * (1 - ratio)));
  return `#${newR.toString(16).padStart(2, "0")}${newG
    .toString(16)
    .padStart(2, "0")}${newB.toString(16).padStart(2, "0")}`;
};

const Section = ({ section }: { section: SectionDefinition }) => {
  const hasGuides = Boolean(section.bulletLabels?.length);
  const hasLines =
    typeof section.lines === "number" && Number.isFinite(section.lines);
  const lineCount = hasLines ? Math.max(0, Math.floor(section.lines ?? 0)) : 0;

  return (
    <article
      className={`planner-section accent-${section.accent ?? "default"}`}
      style={section.style}
    >
      <header className="section-head">
        <span
          className="section-label"
          title="Clique para editar (em breve)"
          style={{ cursor: "default" }}
        >
          {section.label}
        </span>
        {section.description ? (
          <span className="section-description">{section.description}</span>
        ) : null}
      </header>

      {hasGuides ? (
        <ul className="section-guides">
          {section.bulletLabels?.map((label) => (
            <li key={label}>
              <span>{label}</span>
              <span className="guide-line" />
            </li>
          ))}
        </ul>
      ) : hasLines ? (
        <ul className="section-lines">
          {Array.from({ length: lineCount }).map((_, index) => (
            <li key={index}>
              <span className="line" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="section-free-space" />
      )}
    </article>
  );
};

function App() {
  const [selectedTemplateId, setSelectedTemplateId] = useState(
    defaultTemplate.id
  );
  const [orientation, setOrientation] =
    useState<Orientation>(defaultOrientation);
  const [headerTitle, setHeaderTitle] = useState(defaultTemplate.defaultTitle);
  const [subtitle, setSubtitle] = useState(defaultTemplate.defaultSubtitle);
  const [accentColor, setAccentColor] = useState(
    defaultTemplate.palette.accent
  );
  const [customTemplates, setCustomTemplates] = useState<PlannerTemplate[]>([]);
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const [creatorDraft, setCreatorDraft] = useState<TemplateCreatorDraft>(
    createInitialDraft()
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>("az");
  const [zoomMode, setZoomMode] = useState<ZoomMode>("fit");
  const [customZoom, setCustomZoom] = useState(1);
  const [previewScale, setPreviewScale] = useState(1);
  const [areFiltersOpen, setAreFiltersOpen] = useState(false);
  const [documentPanelOpen, setDocumentPanelOpen] = useState(true);
  const [templatePanelOpen, setTemplatePanelOpen] = useState(true);
  const [tipsPanelOpen, setTipsPanelOpen] = useState(false);
  const [builderDetailsOpen, setBuilderDetailsOpen] = useState(true);
  const [builderSectionsOpen, setBuilderSectionsOpen] = useState(true);

  // New features state
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [favoriteTemplates, setFavoriteTemplates] = useState<string[]>([]);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "idle">(
    "idle"
  );
  const [deletedTemplates, setDeletedTemplates] = useState<PlannerTemplate[]>(
    []
  );
  const [customTags, setCustomTags] = useState<string[]>([]);
  const [showDeletedTemplates, setShowDeletedTemplates] = useState(false);
  const [historyStack, setHistoryStack] = useState<HistoryEntry[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [editingElement, setEditingElement] = useState<string | null>(null);
  const [tempEditValue, setTempEditValue] = useState("");

  // New advanced features
  const [isZenMode, setIsZenMode] = useState(false);
  const [showHistoryTimeline, setShowHistoryTimeline] = useState(false);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [commandSearch, setCommandSearch] = useState("");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const previewStageRef = useRef<HTMLDivElement | null>(null);
  const hydrationRef = useRef(false);

  const combinedTemplates = useMemo(
    () => [...templates, ...customTemplates],
    [customTemplates]
  );

  const fallbackTemplate = combinedTemplates[0] ?? defaultTemplate;

  const tagOptions = useMemo(() => {
    const tagSet = new Set<string>();
    combinedTemplates.forEach((template) => {
      template.tags.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [combinedTemplates]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilters =
    Boolean(normalizedQuery) || activeTag !== null || sortOption !== "az";
  const filterSummary = useMemo(() => {
    if (!hasActiveFilters) {
      return "Sem filtros ativos";
    }
    const parts: string[] = [];
    if (searchQuery.trim()) {
      parts.push(`"${searchQuery.trim()}"`);
    }
    if (activeTag) {
      parts.push(`#${activeTag}`);
    }
    if (sortOption !== "az") {
      const sortLabel =
        sortOption === "za" ? "Nome Z-A" : "Personalizados primeiro";
      parts.push(sortLabel);
    }
    return parts.join(" • ");
  }, [hasActiveFilters, searchQuery, activeTag, sortOption]);

  const filteredTemplates = useMemo(() => {
    const filtered = combinedTemplates.filter((template) => {
      if (showOnlyFavorites && !favoriteTemplates.includes(template.id)) {
        return false;
      }
      const matchesTag = activeTag ? template.tags.includes(activeTag) : true;
      if (!matchesTag) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const hay = `${template.name} ${
        template.description
      } ${template.tags.join(" ")}`.toLowerCase();
      return hay.includes(normalizedQuery);
    });

    const compareName = (a: PlannerTemplate, b: PlannerTemplate) =>
      a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" });

    return filtered.sort((a, b) => {
      switch (sortOption) {
        case "za":
          return compareName(b, a);
        case "custom-first": {
          const aCustom = a.id.startsWith("custom-") ? 0 : 1;
          const bCustom = b.id.startsWith("custom-") ? 0 : 1;
          if (aCustom !== bCustom) {
            return aCustom - bCustom;
          }
          return compareName(a, b);
        }
        case "az":
        default:
          return compareName(a, b);
      }
    });
  }, [
    combinedTemplates,
    activeTag,
    normalizedQuery,
    sortOption,
    showOnlyFavorites,
    favoriteTemplates,
  ]);

  const activeTemplate =
    combinedTemplates.find((template) => template.id === selectedTemplateId) ??
    fallbackTemplate;

  useEffect(() => {
    setDocumentPanelOpen(true);
    setTemplatePanelOpen(true);
    setTipsPanelOpen(false);
  }, [activeTemplate.id]);

  useEffect(() => {
    if (isCreatorOpen) {
      return;
    }
    if (filteredTemplates.length === 0) {
      return;
    }
    const exists = filteredTemplates.some(
      (template) => template.id === selectedTemplateId
    );
    if (!exists) {
      setSelectedTemplateId(filteredTemplates[0].id);
    }
  }, [filteredTemplates, selectedTemplateId, isCreatorOpen]);

  const draftTemplate = useMemo(
    () => (isCreatorOpen ? convertDraftToTemplate(creatorDraft) : null),
    [isCreatorOpen, creatorDraft]
  );

  const displayedTemplate = draftTemplate ?? activeTemplate;

  const displayedOrientationOptions = useMemo(() => {
    if (isCreatorOpen) {
      return ["portrait", "landscape"] as Orientation[];
    }
    return getAvailableOrientations(displayedTemplate);
  }, [isCreatorOpen, displayedTemplate]);

  useEffect(() => {
    if (isCreatorOpen) {
      setBuilderDetailsOpen(true);
      setBuilderSectionsOpen(true);
    }
  }, [isCreatorOpen]);

  const displayedOrientation = draftTemplate
    ? displayedOrientationOptions.includes(creatorDraft.orientation)
      ? creatorDraft.orientation
      : displayedOrientationOptions[0] ?? "portrait"
    : displayedOrientationOptions.includes(orientation)
    ? orientation
    : displayedOrientationOptions[0] ?? orientation;

  const activeOrientationOptions = useMemo(
    () => getAvailableOrientations(activeTemplate),
    [activeTemplate]
  );

  useEffect(() => {
    if (isCreatorOpen) {
      return;
    }
    if (
      activeOrientationOptions.length > 0 &&
      !activeOrientationOptions.includes(orientation)
    ) {
      setOrientation(activeOrientationOptions[0]);
    }
  }, [isCreatorOpen, orientation, activeOrientationOptions]);

  useEffect(() => {
    if (!isCreatorOpen || !draftTemplate) {
      return;
    }
    if (
      displayedOrientationOptions.length > 0 &&
      !displayedOrientationOptions.includes(creatorDraft.orientation)
    ) {
      setCreatorDraft((draft) => ({
        ...draft,
        orientation: displayedOrientationOptions[0],
      }));
    }
  }, [
    isCreatorOpen,
    draftTemplate,
    displayedOrientationOptions,
    creatorDraft.orientation,
  ]);

  const displayedLayout =
    displayedTemplate.layouts[displayedOrientation] ??
    (Object.values(displayedTemplate.layouts).find(
      (layout): layout is LayoutDefinition => Boolean(layout)
    ) as LayoutDefinition | undefined);

  const pageSize = useMemo(() => {
    if (displayedOrientation === "portrait") {
      return {
        width: Math.round(mmToPx(210)),
        height: Math.round(mmToPx(297)),
      };
    }
    return {
      width: Math.round(mmToPx(297)),
      height: Math.round(mmToPx(210)),
    };
  }, [displayedOrientation]);

  const renderLayout =
    displayedLayout ?? defaultTemplate.layouts[defaultOrientation]!;

  useEffect(() => {
    if (typeof window === "undefined") {
      hydrationRef.current = true;
      return;
    }

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return;
      }
      const parsed = JSON.parse(raw) as Partial<StoredPreferences>;
      const storedCustom =
        Array.isArray(parsed.customTemplates) &&
        parsed.customTemplates.length > 0
          ? (parsed.customTemplates as PlannerTemplate[])
          : [];
      setCustomTemplates(storedCustom);

      const library = [...templates, ...storedCustom];
      const storedTemplate =
        library.find((template) => template.id === parsed.templateId) ??
        library[0] ??
        defaultTemplate;
      setSelectedTemplateId(storedTemplate.id);

      const available = getAvailableOrientations(storedTemplate);
      const storedOrientation =
        typeof parsed.orientation === "string" &&
        isOrientation(parsed.orientation) &&
        available.includes(parsed.orientation)
          ? parsed.orientation
          : available[0] ?? defaultOrientation;
      setOrientation(storedOrientation);

      setHeaderTitle(
        typeof parsed.headerTitle === "string"
          ? parsed.headerTitle
          : storedTemplate.defaultTitle
      );
      setSubtitle(
        typeof parsed.subtitle === "string"
          ? parsed.subtitle
          : storedTemplate.defaultSubtitle
      );
      setAccentColor(
        typeof parsed.accentColor === "string"
          ? parsed.accentColor
          : storedTemplate.palette.accent
      );

      if (typeof parsed.zoomMode === "string" && isZoomMode(parsed.zoomMode)) {
        setZoomMode(parsed.zoomMode);
      }

      if (typeof parsed.customZoom === "number") {
        setCustomZoom(clampZoom(parsed.customZoom));
      }

      if (typeof parsed.isDarkMode === "boolean") {
        setIsDarkMode(parsed.isDarkMode);
      }

      if (Array.isArray(parsed.favoriteTemplates)) {
        setFavoriteTemplates(parsed.favoriteTemplates);
      }

      if (Array.isArray(parsed.deletedTemplates)) {
        setDeletedTemplates(parsed.deletedTemplates);
      }

      if (Array.isArray(parsed.customTags)) {
        setCustomTags(parsed.customTags);
      }

      if (Array.isArray(parsed.historyStack)) {
        setHistoryStack(parsed.historyStack);
      }

      if (typeof parsed.historyIndex === "number") {
        setHistoryIndex(parsed.historyIndex);
      }
    } catch {
      // ignore malformed data
    } finally {
      hydrationRef.current = true;
    }
  }, []);

  useEffect(() => {
    const stage = previewStageRef.current;
    if (!stage) {
      return;
    }

    const computeFitScale = () => {
      const availableWidth = stage.clientWidth;
      const availableHeight = stage.clientHeight;

      if (!availableWidth || !availableHeight) {
        return null;
      }

      const widthRatio = availableWidth / pageSize.width;
      const heightRatio = availableHeight / pageSize.height;
      const candidate = Math.min(widthRatio, heightRatio, 1);

      if (!Number.isFinite(candidate) || candidate <= 0) {
        return null;
      }

      return clampZoom(candidate);
    };

    const applyScale = () => {
      const nextScale =
        zoomMode === "fit" ? computeFitScale() : clampZoom(customZoom);

      if (nextScale === null) {
        return;
      }

      setPreviewScale((current) =>
        Math.abs(current - nextScale) < 0.005 ? current : nextScale
      );
    };

    applyScale();

    if (zoomMode === "fit") {
      const resizeObserver = new ResizeObserver(applyScale);
      resizeObserver.observe(stage);
      window.addEventListener("resize", applyScale);

      return () => {
        resizeObserver.disconnect();
        window.removeEventListener("resize", applyScale);
      };
    }

    return undefined;
  }, [pageSize.height, pageSize.width, zoomMode, customZoom]);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("mobile-menu-open");
    } else {
      document.body.classList.remove("mobile-menu-open");
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === "?" && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShowKeyboardShortcuts(true);
        return;
      }

      if (e.key === "Escape") {
        if (showKeyboardShortcuts) {
          setShowKeyboardShortcuts(false);
        } else if (showHistoryTimeline) {
          setShowHistoryTimeline(false);
        } else if (isZenMode) {
          setIsZenMode(false);
        } else if (isCreatorOpen) {
          setIsCreatorOpen(false);
          setCreatorDraft(createInitialDraft());
        }
        return;
      }

      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case "p":
            e.preventDefault();
            window.print();
            break;
          case "r":
            e.preventDefault();
            setHeaderTitle(activeTemplate.defaultTitle);
            setSubtitle(activeTemplate.defaultSubtitle);
            setAccentColor(activeTemplate.palette.accent);
            showToast("Template reiniciado");
            break;
          case "d":
            e.preventDefault();
            setIsDarkMode((prev) => !prev);
            break;
          case "n":
            e.preventDefault();
            if (!isCreatorOpen) {
              setIsCreatorOpen(true);
              setCreatorDraft(createInitialDraft());
            }
            break;
          case "f":
            e.preventDefault();
            if (isZenMode) {
              handleToggleZenMode();
            } else {
              setAreFiltersOpen((prev) => !prev);
            }
            break;
          case "h":
            e.preventDefault();
            handleToggleHistoryTimeline();
            break;
          case "i":
            e.preventDefault();
            handleImportTemplate();
            break;
          case "o":
            e.preventDefault();
            handleExportTemplate();
            break;
          case "k":
            e.preventDefault();
            document.querySelector<HTMLInputElement>(".search-input")?.focus();
            break;
          case "z":
            e.preventDefault();
            handleUndo();
            break;
          case "y":
            e.preventDefault();
            handleRedo();
            break;
          case "e":
            e.preventDefault();
            handleExportPNG();
            break;
          case "s":
            e.preventDefault();
            if (isCreatorOpen && canSaveDraft) {
              handleCreatorSave();
            }
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    showKeyboardShortcuts,
    isCreatorOpen,
    activeTemplate.defaultTitle,
    activeTemplate.defaultSubtitle,
    activeTemplate.palette.accent,
  ]);

  const effectiveAccent = draftTemplate
    ? creatorDraft.accentColor
    : accentColor;

  const themeVars = useMemo(() => {
    const soft = tintHex(effectiveAccent, 0.7);
    const strong = shadeHex(effectiveAccent, 0.35);
    return {
      "--accent": effectiveAccent,
      "--accent-soft": soft,
      "--accent-strong": strong,
      "--neutral": displayedTemplate.palette.neutral,
      "--ink": displayedTemplate.palette.ink,
    } as CSSProperties;
  }, [effectiveAccent, displayedTemplate.palette]);

  const interfaceVars = useMemo(
    () =>
      ({
        "--ui-accent": effectiveAccent,
      } as CSSProperties),
    [effectiveAccent]
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    if (!hydrationRef.current) {
      return;
    }
    const payload: StoredPreferences = {
      templateId: activeTemplate.id,
      orientation,
      headerTitle,
      subtitle,
      accentColor,
      zoomMode,
      customZoom,
      customTemplates,
      isDarkMode,
      favoriteTemplates,
      deletedTemplates,
      customTags,
      historyStack,
      historyIndex,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [
    activeTemplate.id,
    orientation,
    headerTitle,
    subtitle,
    accentColor,
    zoomMode,
    customZoom,
    customTemplates,
    isDarkMode,
    favoriteTemplates,
    deletedTemplates,
    customTags,
    historyIndex,
    historyStack,
  ]);

  // Auto-save status indicator
  useEffect(() => {
    if (!hydrationRef.current) {
      return;
    }
    setSaveStatus("saving");
    const timer = setTimeout(() => {
      setSaveStatus("saved");
      const autoSaveTimer = setTimeout(() => {
        setSaveStatus("idle");
      }, 2000);
      return () => clearTimeout(autoSaveTimer);
    }, 500);
    return () => clearTimeout(timer);
  }, [headerTitle, subtitle, accentColor, orientation, activeTemplate.id]);

  const orientationLabel = orientationLabels[displayedOrientation];
  const dimensionLabel =
    displayedOrientation === "portrait"
      ? "A4 · 210 × 297 mm"
      : "A4 · 297 × 210 mm";
  const scalePercent = Math.round(previewScale * 100);
  const accentHexDisplay = effectiveAccent.toUpperCase();
  const filteredCount = filteredTemplates.length;
  const totalTemplateCount = combinedTemplates.length;
  const displayedSectionsCount = renderLayout.sections.length;
  const displayedHelperNotesCount = renderLayout.helperNotes?.length ?? 0;
  const activeOrientationSummary =
    activeOrientationOptions.length > 0
      ? activeOrientationOptions
          .map((option) => orientationLabels[option])
          .join(" / ")
      : orientationLabels[displayedOrientation];
  const creatorOrientationLabel = orientationLabels[creatorDraft.orientation];
  const palette = displayedTemplate.palette;
  const activeTemplateIndex = filteredTemplates.findIndex(
    (template) => template.id === activeTemplate.id
  );
  const safeTemplatePosition =
    activeTemplateIndex >= 0 ? activeTemplateIndex + 1 : 0;
  const templateRangeLabel = isCreatorOpen
    ? "NOVO"
    : filteredTemplates.length > 0 && safeTemplatePosition > 0
    ? `${safeTemplatePosition}/${filteredTemplates.length}`
    : `0/${filteredTemplates.length}`;
  const OrientationIcon =
    displayedOrientation === "portrait" ? IconPortrait : IconLandscape;

  const previewTitle = draftTemplate ? creatorDraft.title : headerTitle;
  const previewSubtitle = draftTemplate ? creatorDraft.subtitle : subtitle;
  const inspectorTitle = isCreatorOpen ? creatorDraft.title : headerTitle;
  const inspectorSubtitle = isCreatorOpen ? creatorDraft.subtitle : subtitle;
  const inspectorAccentColor = isCreatorOpen
    ? creatorDraft.accentColor
    : accentColor;
  const isActiveTemplateCustom = activeTemplate.id.startsWith("custom-");
  const canSaveDraft =
    creatorDraft.sections.length > 0 && creatorDraft.name.trim().length > 0;

  const showToast = useCallback((message: string, type: ToastType = "info") => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: Toast = { id, message, type };

    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const addToHistory = () => {
    const entry: HistoryEntry = {
      templateId: activeTemplate.id,
      headerTitle,
      subtitle,
      accentColor,
      orientation,
      timestamp: Date.now(),
    };
    setHistoryStack((prev) => {
      const newStack = prev.slice(0, historyIndex + 1);
      return [...newStack, entry];
    });
    setHistoryIndex((prev) => prev + 1);
  };

  const handleUndo = useCallback(() => {
    if (historyIndex <= 0) {
      showToast("Nada para desfazer");
      return;
    }
    const prevIndex = historyIndex - 1;
    const entry = historyStack[prevIndex];
    if (entry) {
      setSelectedTemplateId(entry.templateId);
      setHeaderTitle(entry.headerTitle);
      setSubtitle(entry.subtitle);
      setAccentColor(entry.accentColor);
      setOrientation(entry.orientation);
      setHistoryIndex(prevIndex);
      showToast("Desfeito");
    }
  }, [historyIndex, historyStack]);

  const handleRedo = useCallback(() => {
    if (historyIndex >= historyStack.length - 1) {
      showToast("Nada para refazer");
      return;
    }
    const nextIndex = historyIndex + 1;
    const entry = historyStack[nextIndex];
    if (entry) {
      setSelectedTemplateId(entry.templateId);
      setHeaderTitle(entry.headerTitle);
      setSubtitle(entry.subtitle);
      setAccentColor(entry.accentColor);
      setOrientation(entry.orientation);
      setHistoryIndex(nextIndex);
      showToast("Refeito");
    }
  }, [historyIndex, historyStack]);

  const handleExportPNG = useCallback(async () => {
    const plannerPage = document.querySelector(".planner-page") as HTMLElement;
    if (!plannerPage) {
      showToast("Erro ao exportar");
      return;
    }

    showToast("Gerando PNG...");

    try {
      const canvas = await html2canvas(plannerPage, {
        scale: 2,
        backgroundColor: "#ffffff",
        logging: false,
      });

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `planner-${activeTemplate.name
            .toLowerCase()
            .replace(/\s+/g, "-")}-${Date.now()}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          showToast("PNG exportado com sucesso!");
        }
      });
    } catch (error) {
      console.error("Error exporting PNG:", error);
      showToast("Erro ao exportar PNG");
    }
  }, [activeTemplate.name]);

  const handleRestoreTemplate = (template: PlannerTemplate) => {
    setDeletedTemplates((prev) => prev.filter((t) => t.id !== template.id));
    setCustomTemplates((prev) => [...prev, template]);
    showToast(`Template "${template.name}" restaurado`);
  };

  const handlePermanentDelete = (templateId: string) => {
    if (typeof window !== "undefined") {
      const confirmed = window.confirm(
        "Excluir permanentemente este template?"
      );
      if (!confirmed) return;
    }
    setDeletedTemplates((prev) => prev.filter((t) => t.id !== templateId));
    showToast("Template excluído permanentemente");
  };

  const handleToggleFavorite = (templateId: string) => {
    setFavoriteTemplates((prev) => {
      if (prev.includes(templateId)) {
        return prev.filter((id) => id !== templateId);
      }
      return [...prev, templateId];
    });
  };

  const startInlineEdit = (elementId: string, currentValue: string) => {
    if (isCreatorOpen) return; // Não permitir edição inline no modo builder
    setEditingElement(elementId);
    setTempEditValue(currentValue);
  };

  const finishInlineEdit = () => {
    if (!editingElement) return;

    const value = tempEditValue.trim();

    if (editingElement === "header-title" && value) {
      addToHistory();
      setHeaderTitle(value);
      showToast("Título atualizado");
    } else if (editingElement === "header-subtitle") {
      addToHistory();
      setSubtitle(value);
      if (value) {
        showToast("Subtítulo atualizado");
      } else {
        showToast("Subtítulo removido");
      }
    }

    setEditingElement(null);
    setTempEditValue("");
  };

  const cancelInlineEdit = () => {
    setEditingElement(null);
    setTempEditValue("");
  };

  const handleTemplateSelection = (templateId: string) => {
    addToHistory();
    const template =
      combinedTemplates.find((candidate) => candidate.id === templateId) ??
      activeTemplate;
    setIsCreatorOpen(false);
    setCreatorDraft(createInitialDraft());
    setSelectedTemplateId(template.id);
    const available = getAvailableOrientations(template);
    setOrientation(available[0] ?? defaultOrientation);
    setHeaderTitle(template.defaultTitle);
    setSubtitle(template.defaultSubtitle);
    setAccentColor(template.palette.accent);
    setZoomMode("fit");
    setCustomZoom(1);
  };

  const handleOrientationChange = (value: Orientation) => {
    if (isCreatorOpen) {
      setCreatorDraft((draft) => ({ ...draft, orientation: value }));
    } else {
      setOrientation(value);
    }
  };

  const handleResetCurrentTemplate = () => {
    if (isCreatorOpen) {
      setCreatorDraft(createInitialDraft());
      return;
    }
    const available = getAvailableOrientations(activeTemplate);
    setOrientation(available[0] ?? defaultOrientation);
    setHeaderTitle(activeTemplate.defaultTitle);
    setSubtitle(activeTemplate.defaultSubtitle);
    setAccentColor(activeTemplate.palette.accent);
    setZoomMode("fit");
    setCustomZoom(1);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCreatorOpen = () => {
    setCreatorDraft(
      createDraftFromTemplate(
        activeTemplate,
        displayedOrientation,
        headerTitle,
        subtitle,
        effectiveAccent
      )
    );
    setIsCreatorOpen(true);
  };

  const handleCreatorCancel = () => {
    setIsCreatorOpen(false);
    setCreatorDraft(createInitialDraft());
  };

  const handleCreatorAddSection = () => {
    setCreatorDraft((draft) => ({
      ...draft,
      sections: [...draft.sections, createSectionDraft(draft.sections.length)],
    }));
  };

  const handleCreatorSectionChange = (
    id: string,
    changes: Partial<TemplateCreatorSection>
  ) => {
    setCreatorDraft((draft) => ({
      ...draft,
      sections: draft.sections.map((section) =>
        section.id === id ? { ...section, ...changes } : section
      ),
    }));
  };

  const handleCreatorRemoveSection = (id: string) => {
    setCreatorDraft((draft) => ({
      ...draft,
      sections: draft.sections.filter((section) => section.id !== id),
    }));
  };

  const handleCreatorSave = useCallback(() => {
    if (creatorDraft.sections.length === 0) {
      return;
    }
    const templateId = randomId("custom");
    const template = convertDraftToTemplate({
      ...creatorDraft,
      id: templateId,
    });
    setCustomTemplates((prev) => [...prev, template]);
    setIsCreatorOpen(false);
    setCreatorDraft(createInitialDraft());
    setSelectedTemplateId(template.id);
    const available = getAvailableOrientations(template);
    setOrientation(available[0] ?? defaultOrientation);
    setHeaderTitle(template.defaultTitle);
    setSubtitle(template.defaultSubtitle);
    setAccentColor(template.palette.accent);
    setZoomMode("fit");
    setCustomZoom(1);
  }, [creatorDraft]);

  const handleDeleteCurrentTemplate = () => {
    if (!activeTemplate.id.startsWith("custom-")) {
      return;
    }
    if (typeof window !== "undefined") {
      const confirmed = window.confirm("Mover este template para a lixeira?");
      if (!confirmed) {
        return;
      }
    }
    // Move to deleted instead of permanent delete
    setDeletedTemplates((prev) => [...prev, activeTemplate]);
    setCustomTemplates((prev) =>
      prev.filter((template) => template.id !== activeTemplate.id)
    );
    const fallback = templates[0] ?? activeTemplate;
    setIsCreatorOpen(false);
    setCreatorDraft(createInitialDraft());
    setSelectedTemplateId(fallback.id);
    const available = getAvailableOrientations(fallback);
    setOrientation(available[0] ?? defaultOrientation);
    setHeaderTitle(fallback.defaultTitle);
    showToast(`Template "${activeTemplate.name}" movido para lixeira`);
    setSubtitle(fallback.defaultSubtitle);
    setAccentColor(fallback.palette.accent);
    setZoomMode("fit");
    setCustomZoom(1);
  };

  const handleTitleInputChange = (value: string) => {
    if (!isCreatorOpen && value !== headerTitle) {
      addToHistory();
    }
    if (isCreatorOpen) {
      setCreatorDraft((draft) => ({ ...draft, title: value }));
    } else {
      setHeaderTitle(value);
    }
  };

  const handleSubtitleInputChange = (value: string) => {
    if (!isCreatorOpen && value !== subtitle) {
      addToHistory();
    }
    if (isCreatorOpen) {
      setCreatorDraft((draft) => ({ ...draft, subtitle: value }));
    } else {
      setSubtitle(value);
    }
  };

  const handleAccentInputChange = (value: string) => {
    if (isCreatorOpen) {
      setCreatorDraft((draft) => ({ ...draft, accentColor: value }));
    } else {
      setAccentColor(value);
    }
  };

  const handleSortChange = (value: SortOption) => {
    setSortOption(value);
  };

  const toggleFilters = () => {
    setAreFiltersOpen((open) => !open);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveTag(null);
    setSortOption("az");
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleShowKeyboardShortcuts = () => {
    setShowKeyboardShortcuts(true);
  };

  const handleCloseKeyboardShortcuts = () => {
    setShowKeyboardShortcuts(false);
  };

  const handleToggleZenMode = () => {
    setIsZenMode((prev) => !prev);
    if (!isZenMode) {
      showToast("Modo Zen ativado - Pressione F para sair");
    }
  };

  const handleToggleHistoryTimeline = () => {
    setShowHistoryTimeline((prev) => !prev);
  };

  const handleExportTemplate = () => {
    const exportData = {
      template: activeTemplate,
      customizations: {
        title: headerTitle,
        subtitle,
        accentColor,
        orientation,
      },
      exportedAt: new Date().toISOString(),
      version: "1.0",
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `planner-${activeTemplate.name
      .toLowerCase()
      .replace(/\s+/g, "-")}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Template exportado com sucesso!");
  };

  const handleImportTemplate = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        const text = await file.text();
        const data = JSON.parse(text);

        if (data.template && data.customizations) {
          setHeaderTitle(data.customizations.title);
          setSubtitle(data.customizations.subtitle);
          setAccentColor(data.customizations.accentColor);
          setOrientation(data.customizations.orientation);
          showToast("Template importado com sucesso!");
        } else {
          showToast("Formato de arquivo inválido");
        }
      } catch (error) {
        console.error("Error importing:", error);
        showToast("Erro ao importar template");
      }
    };
    input.click();
  };

  const renderCreatorInspector = () => (
    <>
      <section className="inspector-panel collapsible">
        <button
          type="button"
          className="panel-toggle"
          onClick={() => setBuilderDetailsOpen((open) => !open)}
        >
          <span className="panel-icon template-icon">
            <TemplateGlyph name="custom" className="template-icon-svg" />
          </span>
          <div className="panel-text">
            <h3>Novo template</h3>
            <span>Detalhes iniciais</span>
          </div>
          <IconChevronDown
            className={`panel-chevron ${builderDetailsOpen ? "open" : ""}`}
          />
        </button>
        {builderDetailsOpen ? (
          <div className="panel-content">
            <label className="inspector-field">
              <span>Nome</span>
              <input
                type="text"
                value={creatorDraft.name}
                onChange={(event) =>
                  setCreatorDraft((draft) => ({
                    ...draft,
                    name: event.target.value,
                  }))
                }
                placeholder="Nome do template"
              />
            </label>
            <label className="inspector-field">
              <span>Descricao</span>
              <textarea
                value={creatorDraft.description}
                onChange={(event) =>
                  setCreatorDraft((draft) => ({
                    ...draft,
                    description: event.target.value,
                  }))
                }
                placeholder="Como este template sera utilizado?"
                rows={2}
              />
            </label>
            <label className="inspector-field">
              <span>Titulo da pagina</span>
              <input
                type="text"
                value={inspectorTitle}
                onChange={(event) => handleTitleInputChange(event.target.value)}
                placeholder="Titulo do planner"
              />
            </label>
            <label className="inspector-field">
              <span>Frase de apoio</span>
              <input
                type="text"
                value={inspectorSubtitle}
                onChange={(event) =>
                  handleSubtitleInputChange(event.target.value)
                }
                placeholder="Mensagem motivadora"
              />
            </label>
            <label className="inspector-field color-picker">
              <span>Cor destaque</span>
              <input
                type="color"
                value={inspectorAccentColor}
                onChange={(event) =>
                  handleAccentInputChange(event.target.value)
                }
              />
            </label>
            <label className="inspector-field">
              <span>Paletas predefinidas</span>
              <div className="color-palette-grid">
                {colorPalettes.map((palette) => (
                  <button
                    key={palette.name}
                    type="button"
                    className={`palette-option ${
                      inspectorAccentColor === palette.accent ? "active" : ""
                    }`}
                    style={{
                      backgroundColor: palette.accent,
                      borderColor: palette.accent,
                    }}
                    onClick={() => handleAccentInputChange(palette.accent)}
                    title={palette.name}
                    aria-label={`Aplicar paleta ${palette.name}`}
                  >
                    <span className="palette-check">✓</span>
                  </button>
                ))}
              </div>
            </label>
            <div className="creator-columns">
              <span>Colunas</span>
              <input
                type="range"
                min={1}
                max={4}
                value={creatorDraft.columns}
                onChange={(event) =>
                  setCreatorDraft((draft) => ({
                    ...draft,
                    columns: Number(event.target.value),
                  }))
                }
              />
              <span className="creator-columns-value">
                {creatorDraft.columns}
              </span>
            </div>
            <div className="template-stats">
              <div className="stat-block">
                <span className="stat-label">Blocos</span>
                <span className="stat-value">
                  {creatorDraft.sections.length}
                </span>
              </div>
              <div className="stat-block">
                <span className="stat-label">Notas extra</span>
                <span className="stat-value">{displayedHelperNotesCount}</span>
              </div>
              <div className="stat-block">
                <span className="stat-label">Orientacao</span>
                <span className="stat-value">{creatorOrientationLabel}</span>
              </div>
            </div>
            <div className="palette-preview">
              <span className="palette-label">Paleta sugerida</span>
              <div className="palette-swatches">
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: palette.accent }}
                  aria-label="Cor destaque"
                />
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: palette.neutral }}
                  aria-label="Cor neutra"
                />
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: palette.ink }}
                  aria-label="Cor de texto"
                />
              </div>
            </div>
          </div>
        ) : null}
      </section>
      <section className="inspector-panel collapsible">
        <button
          type="button"
          className="panel-toggle"
          onClick={() => setBuilderSectionsOpen((open) => !open)}
        >
          <span className="panel-icon template-icon">
            <TemplateGlyph name="custom" className="template-icon-svg" />
          </span>
          <div className="panel-text">
            <h3>Secoes</h3>
            <span>Edite, reordene ou remova blocos</span>
          </div>
          <IconChevronDown
            className={`panel-chevron ${builderSectionsOpen ? "open" : ""}`}
          />
        </button>
        {builderSectionsOpen ? (
          <div className="panel-content">
            <div className="creator-sections">
              {creatorDraft.sections.map((section, index) => (
                <div className="section-editor" key={section.id}>
                  <div className="section-editor-grid">
                    <label className="inspector-field">
                      <span>Nome</span>
                      <input
                        type="text"
                        value={section.label}
                        onChange={(event) =>
                          handleCreatorSectionChange(section.id, {
                            label: event.target.value,
                          })
                        }
                      />
                    </label>
                    <label className="inspector-field">
                      <span>Tipo</span>
                      <select
                        value={section.type}
                        onChange={(event) => {
                          const nextType = event.target
                            .value as CreatorSectionType;
                          const changes: Partial<TemplateCreatorSection> = {
                            type: nextType,
                          };
                          if (nextType === "list") {
                            changes.bullets =
                              section.bullets || "Item 1\nItem 2\nItem 3";
                          } else if (nextType === "notes") {
                            changes.lines = section.lines || 6;
                            changes.bullets = "";
                          } else {
                            changes.lines = 0;
                            changes.bullets = "";
                          }
                          handleCreatorSectionChange(section.id, changes);
                        }}
                      >
                        <option value="notes">Notas (linhas)</option>
                        <option value="list">Lista</option>
                        <option value="blank">Espaco livre</option>
                      </select>
                    </label>
                    <label className="inspector-field">
                      <span>Realce</span>
                      <select
                        value={section.accent}
                        onChange={(event) =>
                          handleCreatorSectionChange(section.id, {
                            accent: event.target.value as SectionAccent,
                          })
                        }
                      >
                        <option value="default">Padrao</option>
                        <option value="muted">Suave</option>
                        <option value="highlight">Destaque</option>
                        <option value="outline">Contorno</option>
                      </select>
                    </label>
                    {section.type === "notes" ? (
                      <label className="inspector-field">
                        <span>Linhas</span>
                        <input
                          type="number"
                          min={1}
                          max={16}
                          value={section.lines}
                          onChange={(event) =>
                            handleCreatorSectionChange(section.id, {
                              lines: Number(event.target.value),
                            })
                          }
                        />
                      </label>
                    ) : null}
                    {section.type === "list" ? (
                      <label className="inspector-field">
                        <span>Itens (um por linha)</span>
                        <textarea
                          value={section.bullets}
                          onChange={(event) =>
                            handleCreatorSectionChange(section.id, {
                              bullets: event.target.value,
                            })
                          }
                          rows={3}
                        />
                      </label>
                    ) : null}
                    <label className="inspector-field">
                      <span>Descricao</span>
                      <input
                        type="text"
                        value={section.description ?? ""}
                        onChange={(event) =>
                          handleCreatorSectionChange(section.id, {
                            description: event.target.value,
                          })
                        }
                        placeholder="Opcional"
                      />
                    </label>
                  </div>
                  <div className="section-editor-actions">
                    <button
                      type="button"
                      className="creator-remove"
                      onClick={() => handleCreatorRemoveSection(section.id)}
                      disabled={creatorDraft.sections.length <= 1}
                    >
                      <IconTrash className="small-icon" />
                      Remover
                    </button>
                    <span className="section-index">#{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="creator-add"
              onClick={handleCreatorAddSection}
            >
              <IconPlus className="small-icon" />
              Adicionar secao
            </button>
          </div>
        ) : null}
      </section>
    </>
  );

  const renderDefaultInspector = () => (
    <>
      <section className="inspector-panel collapsible">
        <button
          type="button"
          className="panel-toggle"
          onClick={() => setDocumentPanelOpen((open) => !open)}
        >
          <span className="panel-icon">
            <IconTemplate />
          </span>
          <div className="panel-text">
            <h3>Documento</h3>
            <span>Configurar cabecalho</span>
          </div>
          <IconChevronDown
            className={`panel-chevron ${documentPanelOpen ? "open" : ""}`}
          />
        </button>
        {documentPanelOpen ? (
          <div className="panel-content">
            <label className="inspector-field">
              <span>Titulo</span>
              <input
                type="text"
                value={inspectorTitle}
                onChange={(event) => handleTitleInputChange(event.target.value)}
                placeholder="Titulo do planner"
              />
            </label>
            <label className="inspector-field">
              <span>Frase de apoio</span>
              <input
                type="text"
                value={inspectorSubtitle}
                onChange={(event) =>
                  handleSubtitleInputChange(event.target.value)
                }
                placeholder="Mensagem motivadora"
              />
            </label>
            <label className="inspector-field color-picker">
              <span>Cor destaque</span>
              <input
                type="color"
                value={inspectorAccentColor}
                onChange={(event) =>
                  handleAccentInputChange(event.target.value)
                }
              />
            </label>
          </div>
        ) : null}
      </section>
      <section className="inspector-panel collapsible">
        <button
          type="button"
          className="panel-toggle"
          onClick={() => setTemplatePanelOpen((open) => !open)}
        >
          <span className="panel-icon template-icon">
            <TemplateGlyph
              name={activeTemplate.icon}
              className="template-icon-svg"
            />
          </span>
          <div className="panel-text">
            <h3>Template</h3>
            <span>Informacoes gerais</span>
          </div>
          <IconChevronDown
            className={`panel-chevron ${templatePanelOpen ? "open" : ""}`}
          />
        </button>
        {templatePanelOpen ? (
          <div className="panel-content">
            <p className="panel-description">{activeTemplate.description}</p>
            <ul className="tag-cloud">
              {activeTemplate.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <div className="template-stats">
              <div className="stat-block">
                <span className="stat-label">Blocos</span>
                <span className="stat-value">{displayedSectionsCount}</span>
              </div>
              <div className="stat-block">
                <span className="stat-label">Notas extra</span>
                <span className="stat-value">{displayedHelperNotesCount}</span>
              </div>
              <div className="stat-block">
                <span className="stat-label">Orientacoes</span>
                <span className="stat-value">{activeOrientationSummary}</span>
              </div>
            </div>
            <div className="palette-preview">
              <span className="palette-label">Paleta</span>
              <div className="palette-swatches">
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: palette.accent }}
                  aria-label="Cor destaque"
                />
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: palette.neutral }}
                  aria-label="Cor neutra"
                />
                <span
                  className="palette-swatch"
                  style={{ backgroundColor: palette.ink }}
                  aria-label="Cor de texto"
                />
              </div>
            </div>
            <div className="panel-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={handleCreatorOpen}
              >
                <IconPlus className="button-icon" />
                Duplicar para personalizar
              </button>
              {isActiveTemplateCustom ? (
                <button
                  type="button"
                  className="danger-button"
                  onClick={handleDeleteCurrentTemplate}
                >
                  <IconTrash className="button-icon" />
                  Excluir template
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>
      {activeTemplate.tips ? (
        <section className="inspector-panel collapsible">
          <button
            type="button"
            className="panel-toggle"
            onClick={() => setTipsPanelOpen((open) => !open)}
          >
            <span className="panel-icon">
              <IconSpark />
            </span>
            <div className="panel-text">
              <h3>Dicas rápidas</h3>
              <span>Use como guia</span>
            </div>
            <IconChevronDown
              className={`panel-chevron ${tipsPanelOpen ? "open" : ""}`}
            />
          </button>
          {tipsPanelOpen ? (
            <div className="panel-content">
              <ul className="tip-list">
                {activeTemplate.tips.map((tip) => (
                  <li key={tip}>
                    <IconSpark className="tip-icon" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
      {deletedTemplates.length > 0 ? (
        <section className="inspector-panel collapsible">
          <button
            type="button"
            className="panel-toggle"
            onClick={() => setShowDeletedTemplates((open) => !open)}
          >
            <span className="panel-icon">
              <IconTrash />
            </span>
            <div className="panel-text">
              <h3>Templates deletados</h3>
              <span>{deletedTemplates.length} na lixeira</span>
            </div>
            <IconChevronDown
              className={`panel-chevron ${showDeletedTemplates ? "open" : ""}`}
            />
          </button>
          {showDeletedTemplates ? (
            <div className="panel-content">
              <ul className="deleted-list">
                {deletedTemplates.map((template) => (
                  <li key={template.id} className="deleted-item">
                    <span className="deleted-name">{template.name}</span>
                    <div className="deleted-actions">
                      <button
                        type="button"
                        className="btn-small"
                        onClick={() => handleRestoreTemplate(template)}
                        title="Restaurar"
                      >
                        <IconRestore className="small-icon" />
                      </button>
                      <button
                        type="button"
                        className="btn-small danger"
                        onClick={() => handlePermanentDelete(template.id)}
                        title="Excluir permanentemente"
                      >
                        <IconTrash className="small-icon" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
    </>
  );

  return (
    <div
      className={`workspace-shell ${isZenMode ? "zen-mode" : ""}`}
      style={interfaceVars}
    >
      <style>
        {`@page { size: A4 ${displayedOrientation}; margin: 1.2cm; }`}
      </style>
      {!isZenMode && (
        <header className="topbar">
          <div className="topbar-left">
            <div className="brand">
              <span className="brand-icon">
                <IconBrand />
              </span>
              <div className="brand-copy">
                <span className="brand-title">Planner Studio</span>
                <span className="brand-subtitle">{displayedTemplate.name}</span>
              </div>
            </div>
            {saveStatus !== "idle" && (
              <span className={`save-indicator ${saveStatus}`}>
                {saveStatus === "saving" ? "Salvando..." : "Salvo"}
              </span>
            )}
          </div>
          <div className="topbar-center">
            <span className="topbar-pill">
              <OrientationIcon className="pill-icon" />
              <span>{orientationLabel}</span>
            </span>
            <span className="topbar-pill">
              <IconRuler className="pill-icon" />
              <span>{dimensionLabel}</span>
            </span>
            <span className="topbar-pill">
              <IconTemplate className="pill-icon" />
              <span>
                {isCreatorOpen
                  ? "Montando novo template"
                  : `${filteredCount} de ${totalTemplateCount} ${
                      filteredCount === 1 ? "modelo" : "modelos"
                    }`}
              </span>
            </span>
          </div>
          <div className="topbar-actions">
            {isCreatorOpen ? (
              <>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={handleCreatorCancel}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className="btn primary"
                  onClick={handleCreatorSave}
                  disabled={!canSaveDraft}
                >
                  <IconSpark className="button-icon" />
                  Salvar template
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn icon-only mobile-menu-toggle"
                  onClick={handleToggleMobileMenu}
                  title="Menu"
                  aria-label="Abrir menu"
                >
                  {isMobileMenuOpen ? (
                    <IconClose className="button-icon" />
                  ) : (
                    <IconMenu className="button-icon" />
                  )}
                </button>
                <button
                  type="button"
                  className="btn icon-only"
                  onClick={handleShowKeyboardShortcuts}
                  title="Atalhos de teclado"
                  aria-label="Mostrar atalhos de teclado"
                >
                  <IconKeyboard className="button-icon" />
                </button>
                <button
                  type="button"
                  className="btn icon-only"
                  onClick={handleToggleDarkMode}
                  title={isDarkMode ? "Modo claro" : "Modo escuro"}
                  aria-label={
                    isDarkMode ? "Ativar modo claro" : "Ativar modo escuro"
                  }
                >
                  {isDarkMode ? (
                    <IconSun className="button-icon" />
                  ) : (
                    <IconMoon className="button-icon" />
                  )}
                </button>
                <button
                  type="button"
                  className={`btn icon-only ${areFiltersOpen ? "active" : ""} ${
                    hasActiveFilters ? "has-filters" : ""
                  }`}
                  onClick={toggleFilters}
                  title={
                    areFiltersOpen ? "Recolher filtros" : "Mostrar filtros"
                  }
                  aria-label={
                    areFiltersOpen ? "Recolher filtros" : "Mostrar filtros"
                  }
                >
                  <IconFilter className="button-icon" />
                </button>
                <button
                  type="button"
                  className="btn icon-only"
                  onClick={handleExportPNG}
                  title="Exportar como PNG"
                  aria-label="Exportar como PNG"
                >
                  <IconImage className="button-icon" />
                </button>
                <button
                  type="button"
                  className="btn icon-only"
                  onClick={handleUndo}
                  disabled={historyIndex <= 0}
                  title="Desfazer (Ctrl+Z)"
                  aria-label="Desfazer"
                >
                  <IconUndo className="button-icon" />
                </button>
                <button
                  type="button"
                  className="btn icon-only"
                  onClick={handleRedo}
                  disabled={historyIndex >= historyStack.length - 1}
                  title="Refazer (Ctrl+Y)"
                  aria-label="Refazer"
                >
                  <IconRedo className="button-icon" />
                </button>
                <button
                  type="button"
                  className={`btn icon-only ${isZenMode ? "active" : ""}`}
                  onClick={handleToggleZenMode}
                  title="Modo Zen (F)"
                  aria-label="Alternar modo zen"
                >
                  {isZenMode ? (
                    <IconCompress className="button-icon" />
                  ) : (
                    <IconExpand className="button-icon" />
                  )}
                </button>
                <button
                  type="button"
                  className={`btn icon-only ${
                    showHistoryTimeline ? "active" : ""
                  }`}
                  onClick={handleToggleHistoryTimeline}
                  title="Histórico (H)"
                  aria-label="Ver histórico de alterações"
                >
                  <IconHistory className="button-icon" />
                </button>
                <button
                  type="button"
                  className="btn icon-only"
                  onClick={handleImportTemplate}
                  title="Importar Template (I)"
                  aria-label="Importar template de arquivo"
                >
                  <IconUpload className="button-icon" />
                </button>
                <button
                  type="button"
                  className="btn icon-only"
                  onClick={handleExportTemplate}
                  title="Exportar Template (O)"
                  aria-label="Exportar template atual"
                >
                  <IconDownloadAlt className="button-icon" />
                </button>
                <button
                  type="button"
                  className="btn outline"
                  onClick={handleResetCurrentTemplate}
                >
                  <IconReset className="button-icon" />
                  Reiniciar
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={handleCreatorOpen}
                >
                  <IconPlus className="button-icon" />
                  Personalizar
                </button>
                <button
                  type="button"
                  className="btn primary"
                  onClick={handlePrint}
                >
                  <IconPrint className="button-icon" />
                  Imprimir
                </button>
              </>
            )}
          </div>
        </header>
      )}
      <div className="workspace-body">
        {isMobileMenuOpen && (
          <div className="mobile-overlay" onClick={handleToggleMobileMenu} />
        )}
        {!isZenMode && (
          <aside className="sidebar">
            <div className="sidebar-header">
              <span className="sidebar-title">Biblioteca</span>
              <span className="sidebar-subtitle">
                Templates ({filteredCount}/{totalTemplateCount})
              </span>
            </div>
            <div className="sidebar-filter">
              <div className="sidebar-tools">
                <div className="sidebar-search">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Buscar templates..."
                    aria-label="Buscar templates"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Limpar busca"
                    >
                      x
                    </button>
                  ) : null}
                </div>
                <select
                  className="sidebar-sort"
                  value={sortOption}
                  onChange={(event) =>
                    handleSortChange(event.target.value as SortOption)
                  }
                  aria-label="Ordenar templates"
                >
                  <option value="az">Nome (A-Z)</option>
                  <option value="za">Nome (Z-A)</option>
                  <option value="custom-first">Personalizados primeiro</option>
                </select>
              </div>
              <div className="filter-toolbar">
                <button
                  type="button"
                  className={`filter-toggle ${
                    showOnlyFavorites ? "active" : ""
                  }`}
                  onClick={() => {
                    setShowOnlyFavorites((prev) => !prev);
                    if (!showOnlyFavorites && favoriteTemplates.length === 0) {
                      showToast("Nenhum favorito encontrado", "warning");
                    }
                  }}
                  title={
                    showOnlyFavorites ? "Mostrar todos" : "Mostrar favoritos"
                  }
                  aria-label={
                    showOnlyFavorites
                      ? "Mostrar todos os templates"
                      : "Mostrar apenas favoritos"
                  }
                >
                  {showOnlyFavorites ? (
                    <IconHeartFilled className="filter-toggle-icon" />
                  ) : (
                    <IconHeart className="filter-toggle-icon" />
                  )}
                  <span>{showOnlyFavorites ? "Favoritos" : "Todos"}</span>
                </button>
                <button
                  type="button"
                  className={`filter-toggle ${areFiltersOpen ? "open" : ""}`}
                  onClick={toggleFilters}
                  aria-label={
                    areFiltersOpen
                      ? "Recolher filtros de tag"
                      : "Mostrar filtros de tag"
                  }
                >
                  <IconChevronDown className="filter-toggle-icon" />
                  <span>Filtros</span>
                </button>
                {hasActiveFilters && !areFiltersOpen ? (
                  <div className="filter-pill">
                    <span>{filterSummary}</span>
                    <button type="button" onClick={handleClearFilters}>
                      Limpar
                    </button>
                  </div>
                ) : null}
              </div>
              {areFiltersOpen ? (
                <div className="tag-chips" role="list">
                  <button
                    type="button"
                    className={`tag-chip ${activeTag === null ? "active" : ""}`}
                    onClick={() => setActiveTag(null)}
                  >
                    Todos
                  </button>
                  {tagOptions.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`tag-chip ${
                        activeTag === tag ? "active" : ""
                      }`}
                      onClick={() => setActiveTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                  {hasActiveFilters ? (
                    <button
                      type="button"
                      className="tag-chip clear"
                      onClick={handleClearFilters}
                    >
                      Limpar filtros
                    </button>
                  ) : null}
                </div>
              ) : null}
            </div>
            <div className="template-gallery">
              <button
                type="button"
                className="template-card create-card"
                onClick={handleCreatorOpen}
              >
                <span className="template-card-icon create-icon">
                  <IconPlus className="template-icon-svg" />
                </span>
                <div className="template-card-body">
                  <span className="template-card-title">Novo template</span>
                  <span className="template-card-description">
                    Monte um layout do zero ou adapte o selecionado.
                  </span>
                </div>
              </button>
              {filteredTemplates.map((template) => {
                const isActive = template.id === selectedTemplateId;
                const accent = template.palette.accent;
                const isCustomTemplate = template.id.startsWith("custom-");
                const isFavorite = favoriteTemplates.includes(template.id);
                return (
                  <div key={template.id} className="template-card-wrapper">
                    <button
                      type="button"
                      className={`template-card ${isActive ? "active" : ""}`}
                      onClick={() => handleTemplateSelection(template.id)}
                      style={
                        isActive
                          ? {
                              borderColor: accent,
                              boxShadow: `0 12px 28px -18px ${accent}b3`,
                            }
                          : undefined
                      }
                    >
                      <span
                        className="template-card-icon"
                        style={{ color: isActive ? accent : "#6272ff" }}
                      >
                        <TemplateGlyph
                          name={template.icon}
                          className="template-icon-svg"
                        />
                      </span>
                      <div className="template-card-body">
                        <span className="template-card-title">
                          {template.name}
                        </span>
                        <span className="template-card-description">
                          {template.description}
                        </span>
                        <ul className="template-card-tags">
                          {template.tags.slice(0, 3).map((tag) => (
                            <li key={tag}>{tag}</li>
                          ))}
                        </ul>
                        {isCustomTemplate ? (
                          <span className="template-badge">Personalizado</span>
                        ) : null}
                      </div>
                    </button>
                    <button
                      type="button"
                      className={`favorite-button ${
                        isFavorite ? "active" : ""
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(template.id);
                      }}
                      title={
                        isFavorite
                          ? "Remover dos favoritos"
                          : "Adicionar aos favoritos"
                      }
                      aria-label={
                        isFavorite
                          ? "Remover dos favoritos"
                          : "Adicionar aos favoritos"
                      }
                    >
                      {isFavorite ? (
                        <IconHeartFilled className="button-icon" />
                      ) : (
                        <IconHeart className="button-icon" />
                      )}
                    </button>
                  </div>
                );
              })}
              {filteredTemplates.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <IconTemplate style={{ width: "48px", height: "48px" }} />
                  </div>
                  <h3 className="empty-state-title">
                    Nenhum template encontrado
                  </h3>
                  <p className="empty-state-description">
                    Não encontramos templates que correspondam à sua busca.
                    {searchQuery && ` Tente ajustar o termo "${searchQuery}"`}
                    {activeTag && ` ou remover o filtro`}.
                  </p>
                  <div className="empty-state-actions">
                    {searchQuery || activeTag ? (
                      <button
                        type="button"
                        className="btn outline"
                        onClick={() => {
                          setSearchQuery("");
                          setActiveTag(null);
                        }}
                      >
                        <IconFilter className="button-icon" />
                        Limpar Filtros
                      </button>
                    ) : null}
                    <button
                      type="button"
                      className="btn primary"
                      onClick={handleCreatorOpen}
                    >
                      <IconPlus className="button-icon" />
                      Criar Template Personalizado
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </aside>
        )}
        <main className="workspace-main">
          {!isZenMode && (
            <div className="secondary-toolbar">
              <div className="toolbar-group">
                <span className="toolbar-label">Orientacao</span>
                <div className="segmented-control">
                  {displayedOrientationOptions.map((option) => {
                    const Icon =
                      option === "portrait" ? IconPortrait : IconLandscape;
                    const isActive = option === displayedOrientation;
                    return (
                      <button
                        key={option}
                        type="button"
                        className={`segmented-option ${
                          isActive ? "active" : ""
                        }`}
                        onClick={() => handleOrientationChange(option)}
                        style={
                          isActive
                            ? {
                                backgroundColor: effectiveAccent,
                                borderColor: effectiveAccent,
                                color: "#ffffff",
                              }
                            : undefined
                        }
                      >
                        <Icon className="segmented-icon" />
                        <span>{orientationLabels[option]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="toolbar-group zoom-group">
                <span className="toolbar-label">Zoom</span>
                <div className="zoom-control">
                  <button
                    type="button"
                    className={`zoom-button ${
                      zoomMode === "fit" ? "active" : ""
                    }`}
                    onClick={() => setZoomMode("fit")}
                  >
                    Ajustar
                  </button>
                  <input
                    type="range"
                    min={Math.round(MIN_ZOOM * 100)}
                    max={Math.round(MAX_ZOOM * 100)}
                    step={5}
                    value={Math.round(
                      (zoomMode === "fit" ? previewScale : customZoom) * 100
                    )}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      const next = clampZoom(value / 100);
                      setCustomZoom(next);
                      setZoomMode("custom");
                    }}
                  />
                  <button
                    type="button"
                    className={`zoom-button ${
                      zoomMode === "custom" && Math.abs(customZoom - 1) < 0.01
                        ? "active"
                        : ""
                    }`}
                    onClick={() => {
                      setCustomZoom(1);
                      setZoomMode("custom");
                    }}
                  >
                    100%
                  </button>
                </div>
                <span className="zoom-value">{scalePercent}%</span>
              </div>
              <div className="toolbar-meta">
                <div className="color-summary">
                  <span
                    className="color-chip"
                    style={{ backgroundColor: effectiveAccent }}
                  />
                  <span className="color-label">{accentHexDisplay}</span>
                </div>
                <div className="template-index-badge">{templateRangeLabel}</div>
              </div>
            </div>
          )}
          <div className="preview-canvas">
            <div className="preview-stage" ref={previewStageRef}>
              <div
                className="planner-sheet"
                style={{
                  width: `${pageSize.width * previewScale}px`,
                  height: `${pageSize.height * previewScale}px`,
                }}
              >
                <div
                  className={`planner-page ${displayedOrientation}`}
                  data-orientation={displayedOrientation}
                  style={{
                    ...themeVars,
                    width: `${pageSize.width}px`,
                    height: `${pageSize.height}px`,
                    transform: `scale(${previewScale})`,
                  }}
                >
                  <header className="planner-header">
                    <div>
                      {editingElement === "header-title" ? (
                        <input
                          type="text"
                          className="inline-edit-input title-edit"
                          value={tempEditValue}
                          onChange={(e) => setTempEditValue(e.target.value)}
                          onBlur={finishInlineEdit}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              finishInlineEdit();
                            } else if (e.key === "Escape") {
                              cancelInlineEdit();
                            }
                          }}
                          autoFocus
                        />
                      ) : (
                        <h2
                          onClick={() =>
                            !isCreatorOpen &&
                            startInlineEdit("header-title", previewTitle)
                          }
                          className={isCreatorOpen ? "" : "editable-text"}
                          title={isCreatorOpen ? "" : "Clique para editar"}
                        >
                          {previewTitle}
                        </h2>
                      )}
                      {editingElement === "header-subtitle" ? (
                        <input
                          type="text"
                          className="inline-edit-input subtitle-edit"
                          value={tempEditValue}
                          onChange={(e) => setTempEditValue(e.target.value)}
                          onBlur={finishInlineEdit}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              finishInlineEdit();
                            } else if (e.key === "Escape") {
                              cancelInlineEdit();
                            }
                          }}
                          autoFocus
                          placeholder="Adicione um subtítulo..."
                        />
                      ) : (
                        <p
                          onClick={() =>
                            !isCreatorOpen &&
                            startInlineEdit(
                              "header-subtitle",
                              previewSubtitle || ""
                            )
                          }
                          className={isCreatorOpen ? "" : "editable-text"}
                          title={isCreatorOpen ? "" : "Clique para editar"}
                          style={{
                            minHeight: previewSubtitle ? "auto" : "1.2em",
                            opacity: previewSubtitle ? 1 : 0.5,
                          }}
                        >
                          {previewSubtitle || "Clique para adicionar subtítulo"}
                        </p>
                      )}
                    </div>
                  </header>
                  <div
                    className="planner-grid"
                    style={{
                      gridTemplateColumns: renderLayout.gridTemplateColumns,
                      gridTemplateRows: renderLayout.gridTemplateRows,
                      gap: renderLayout.gap ?? "0.6rem",
                    }}
                  >
                    {renderLayout.sections.map((section) => (
                      <Section key={section.id} section={section} />
                    ))}
                  </div>
                  {renderLayout.helperNotes ? (
                    <footer className="planner-footer">
                      {renderLayout.helperNotes.map((note) => (
                        <p key={note}>{note}</p>
                      ))}
                    </footer>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </main>
        <aside className="inspector">
          {isCreatorOpen ? renderCreatorInspector() : renderDefaultInspector()}
        </aside>
      </div>
      <footer className="statusbar">
        <div className="status-item">
          <IconTemplate className="status-icon" />
          <span>{displayedTemplate.name}</span>
          <span className="status-meta">{templateRangeLabel}</span>
        </div>
        <div className="status-item">
          <IconRuler className="status-icon" />
          <span>{dimensionLabel}</span>
        </div>
        <div className="status-item">
          <span
            className="status-color"
            style={{ backgroundColor: effectiveAccent }}
          />
          <span>{accentHexDisplay}</span>
        </div>
        <div className="status-item">
          <OrientationIcon className="status-icon" />
          <span>{orientationLabel}</span>
          <span className="status-meta">{scalePercent}%</span>
        </div>
      </footer>

      <div className="toast-container" aria-live="polite" aria-atomic="true">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <div className="toast-content">
              {toast.type === "success" && (
                <svg
                  className="toast-icon"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              {toast.type === "error" && (
                <svg
                  className="toast-icon"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              {toast.type === "warning" && (
                <svg
                  className="toast-icon"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              {toast.type === "info" && (
                <svg
                  className="toast-icon"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
              <span className="toast-message">{toast.message}</span>
            </div>
            <button
              className="toast-close"
              onClick={() =>
                setToasts((prev) => prev.filter((t) => t.id !== toast.id))
              }
              aria-label="Fechar notificação"
            >
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {showHistoryTimeline && (
        <div className="history-timeline">
          <div className="history-header">
            <h2>
              <IconHistory style={{ width: "1.25rem", height: "1.25rem" }} />
              Histórico de Alterações
            </h2>
            <button
              type="button"
              className="btn icon-only"
              onClick={handleToggleHistoryTimeline}
              aria-label="Fechar histórico"
            >
              <IconClose className="button-icon" />
            </button>
          </div>
          <div className="history-body">
            {historyStack.length === 0 ? (
              <div className="history-empty">
                <p>Nenhuma alteração registrada ainda.</p>
                <p style={{ fontSize: "0.75rem", marginTop: "0.5rem" }}>
                  Suas mudanças aparecerão aqui.
                </p>
              </div>
            ) : (
              historyStack.map((entry, index) => {
                const isCurrent = index === historyIndex;
                const timestamp = new Date(entry.timestamp || Date.now());
                const timeStr = timestamp.toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                });
                const dateStr = timestamp.toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "short",
                });

                return (
                  <div
                    key={index}
                    className={`history-item ${isCurrent ? "current" : ""}`}
                    onClick={() => {
                      const delta = index - historyIndex;
                      if (delta > 0) {
                        for (let i = 0; i < delta; i++) handleRedo();
                      } else if (delta < 0) {
                        for (let i = 0; i < Math.abs(delta); i++) handleUndo();
                      }
                    }}
                  >
                    <div className="history-item-time">
                      {dateStr} às {timeStr}
                    </div>
                    <div className="history-item-action">
                      {entry.templateId ? "Template alterado" : "Customização"}
                    </div>
                    <div className="history-item-detail">
                      {entry.templateId
                        ? combinedTemplates.find(
                            (t: PlannerTemplate) => t.id === entry.templateId
                          )?.name || "Template"
                        : "Alterações aplicadas"}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {showKeyboardShortcuts && (
        <div className="modal-overlay" onClick={handleCloseKeyboardShortcuts}>
          <div
            className="modal-content shortcuts-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>⌨️ Atalhos de Teclado</h2>
              <button
                type="button"
                className="btn icon-only"
                onClick={handleCloseKeyboardShortcuts}
                aria-label="Fechar"
              >
                <IconClose className="button-icon" />
              </button>
            </div>
            <div className="modal-body">
              <div className="shortcuts-section">
                <h3 className="shortcuts-category">📋 Ações Principais</h3>
                <div className="shortcuts-grid">
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>P</kbd>
                    </div>
                    <span className="shortcut-description">
                      Imprimir planner
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>E</kbd>
                    </div>
                    <span className="shortcut-description">
                      Exportar como PNG
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>R</kbd>
                    </div>
                    <span className="shortcut-description">
                      Reiniciar template
                    </span>
                  </div>
                </div>
              </div>

              <div className="shortcuts-section">
                <h3 className="shortcuts-category">↩️ Histórico</h3>
                <div className="shortcuts-grid">
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>Z</kbd>
                    </div>
                    <span className="shortcut-description">
                      Desfazer alteração
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>Y</kbd>
                    </div>
                    <span className="shortcut-description">
                      Refazer alteração
                    </span>
                  </div>
                </div>
              </div>

              <div className="shortcuts-section">
                <h3 className="shortcuts-category">🔍 Navegação</h3>
                <div className="shortcuts-grid">
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>K</kbd>
                    </div>
                    <span className="shortcut-description">
                      Focar campo de busca
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>F</kbd>
                    </div>
                    <span className="shortcut-description">
                      Mostrar/ocultar filtros
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>N</kbd>
                    </div>
                    <span className="shortcut-description">
                      Criar template personalizado
                    </span>
                  </div>
                </div>
              </div>

              <div className="shortcuts-section">
                <h3 className="shortcuts-category">🎨 Interface</h3>
                <div className="shortcuts-grid">
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>D</kbd>
                    </div>
                    <span className="shortcut-description">
                      Alternar modo escuro
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>F</kbd>
                    </div>
                    <span className="shortcut-description">
                      Modo Zen (fullscreen)
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>H</kbd>
                    </div>
                    <span className="shortcut-description">
                      Ver histórico de alterações
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>I</kbd>
                    </div>
                    <span className="shortcut-description">
                      Importar template
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>O</kbd>
                    </div>
                    <span className="shortcut-description">
                      Exportar template
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Esc</kbd>
                    </div>
                    <span className="shortcut-description">
                      Fechar modais/diálogos
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>?</kbd>
                    </div>
                    <span className="shortcut-description">
                      Mostrar esta ajuda
                    </span>
                  </div>
                </div>
              </div>

              <div className="shortcuts-section">
                <h3 className="shortcuts-category">✏️ No Editor</h3>
                <div className="shortcuts-grid">
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Ctrl</kbd> + <kbd>S</kbd>
                    </div>
                    <span className="shortcut-description">
                      Salvar template customizado
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Enter</kbd>
                    </div>
                    <span className="shortcut-description">
                      Salvar edição inline
                    </span>
                  </div>
                  <div className="shortcut-item">
                    <div className="shortcut-keys">
                      <kbd>Esc</kbd>
                    </div>
                    <span className="shortcut-description">
                      Cancelar edição
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
