import { useEffect, type MouseEvent } from "react";
import { useAtom } from "jotai";
import { useLocation } from "react-router-dom";
import { PanelLeft, PanelRight, Search } from "lucide-react";
import { useCommandPalette } from "@/components/command-palette";
import { CommunityMark } from "@/components/brand/community-mark";
import { appSidebarVisibleAtom } from "@/stores/ui";
import { DESKTOP_VERSION, versionLabel } from "@/lib/build-info";
import { openExternalUrl } from "@/lib/external-links";
import { useActiveProfileName } from "@/hooks/use-profiles";
import { rememberTopTabPath } from "./use-active-top-tab";
import s from "./app-top-bar.module.css";

const DESKTOP_VERSION_PARAM = versionLabel(DESKTOP_VERSION);
const BRAND_URL = `https://osmaigc.com?source=osm_desktop&version=${encodeURIComponent(DESKTOP_VERSION_PARAM)}`;

export function AppTopBar() {
  const location = useLocation();
  const activeProfile = useActiveProfileName();
  useEffect(() => {
    rememberTopTabPath(activeProfile, `${location.pathname}${location.search}`);
  }, [activeProfile, location.pathname, location.search]);
  const { openCommandPalette } = useCommandPalette();
  const [sidebarVisible, setSidebarVisible] = useAtom(appSidebarVisibleAtom);
  const sessionRoute = /^\/tasks\/[^/]+/.test(location.pathname);
  const openBrandSite = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    void openExternalUrl(BRAND_URL);
  };
  const toggleCanvas = () => {
    if (!sessionRoute) return;
    window.dispatchEvent(new CustomEvent("hermes:toggle-preview"));
  };

  return (
    <header className={s.topbar} data-window-drag data-tauri-drag-region="deep">
      <a
        className={s.brand}
        aria-label="打开 OSM 开源元宇宙官网"
        href={BRAND_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="打开 OSM 开源元宇宙官网"
        onClick={openBrandSite}
        data-no-drag
      >
        <CommunityMark className={s.brandMark} width={22} />
        <span className={s.wordmark}>OSM Hermes</span>
        <span className={s.edition}>社区版</span>
      </a>

      <div className={s.dragSpace} aria-hidden="true" />

      <div className={s.actions}>
        <button
          type="button"
          className={s.iconBtn}
          onClick={openCommandPalette}
          title="搜索命令、对话或文件 (⌘ K)"
          aria-label="搜索命令、对话或文件"
          data-no-drag
        >
          <Search size={14} />
        </button>
        <button
          type="button"
          className={s.toolBtn}
          data-active={sidebarVisible ? "true" : undefined}
          onClick={() => setSidebarVisible(!sidebarVisible)}
          title={sidebarVisible ? "收起会话栏" : "展开会话栏"}
          aria-label={sidebarVisible ? "收起会话栏" : "展开会话栏"}
          aria-pressed={sidebarVisible}
          data-no-drag
        >
          <PanelLeft size={14} />
          <span>会话</span>
        </button>
        <button
          type="button"
          className={s.toolBtn}
          disabled={!sessionRoute}
          onClick={toggleCanvas}
          title={sessionRoute ? "打开/关闭画布" : "画布在对话页可用"}
          data-no-drag
        >
          <PanelRight size={14} />
          <span>画布</span>
        </button>
      </div>
    </header>
  );
}
