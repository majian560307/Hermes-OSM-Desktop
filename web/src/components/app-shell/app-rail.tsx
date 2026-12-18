import { useNavigate, useLocation } from "react-router-dom";
import {
  Brain,
  LayoutDashboard,
  MessageSquare,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "@hermes/shared-ui";
import { ProfileSelector } from "@/components/sidebar/profile-selector";
import { useActiveProfileName } from "@/hooks/use-profiles";
import {
  TOP_TABS,
  useActiveTopTab,
  topTabDestination,
  type TopTab,
} from "./use-active-top-tab";
import s from "./app-rail.module.css";

const RAIL_ICONS: Partial<Record<TopTab, LucideIcon>> = {
  workbench: LayoutDashboard,
  skills: Sparkles,
  gateway: MessageSquare,
  hermesMemory: Brain,
  advanced: SlidersHorizontal,
};

/** 左侧 64px 图标导航栏：品牌标 → 五个视图入口 → 主题切换 → 档案头像。 */
export function AppRail() {
  const navigate = useNavigate();
  const location = useLocation();
  const activeProfile = useActiveProfileName();
  const activeTab = useActiveTopTab();
  const { config: themeConfig, update: updateTheme } = useTheme();
  const isDarkTheme = ["dark", "dark-modern", "dracula", "catppuccin-mocha", "black-gold"].includes(
    themeConfig.theme,
  );
  const nextTheme = isDarkTheme ? "blue-white" : "black-gold";
  const ThemeIcon = isDarkTheme ? Sun : Moon;
  const themeToggleLabel = `切换到${isDarkTheme ? "浅色" : "深色"}模式`;

  return (
    <nav className={s.rail} aria-label="主导航">
      <button
        type="button"
        className={s.railBrand}
        onClick={() => navigate("/")}
        title="OSM Hermes · 工作台"
        aria-label="回到工作台"
      >
        <span className={s.railBrandLetter}>O</span>
      </button>

      <div className={s.railNav}>
        {TOP_TABS.map((tab) => {
          const Icon = RAIL_ICONS[tab.id] ?? Sparkles;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              className={s.railBtn}
              data-active={active ? "true" : undefined}
              aria-current={active ? "page" : undefined}
              title={tab.label}
              aria-label={tab.label}
              onClick={() => navigate(topTabDestination(activeProfile, tab, location.pathname))}
            >
              <Icon size={17} strokeWidth={1.8} />
            </button>
          );
        })}
      </div>

      <div className={s.railSpacer} />

      <button
        type="button"
        className={s.railBtn}
        onClick={() => updateTheme({ theme: nextTheme })}
        title={themeToggleLabel}
        aria-label={themeToggleLabel}
        data-theme-mode={themeConfig.theme}
      >
        <ThemeIcon size={16} strokeWidth={1.8} />
      </button>

      <ProfileSelector variant="rail" />
    </nav>
  );
}
