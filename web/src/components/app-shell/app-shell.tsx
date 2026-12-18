import type { ReactNode } from "react";
import { useAtom } from "jotai";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { IconButton } from "@hermes/shared-ui";
import { appSidebarVisibleAtom } from "@/stores/ui";
import { AppTopBar } from "./app-top-bar";
import { AppRail } from "./app-rail";
import { AppSidebar } from "./app-sidebar";
import { AppStatusBar } from "./app-status-bar";
import { ConnectionTargetNotice } from "./connection-target-notice";
import { ModelOnboardingDialog } from "./model-onboarding-dialog";
import { TOP_TABS, useActiveTopTab } from "./use-active-top-tab";
import s from "./app-shell.module.css";

const SIDE_CAPTIONS: Record<string, string> = {
  workbench: "对话 · 项目 · 智能体",
  skills: "模型 · 技能 · MCP",
  gateway: "微信 · 飞书 · 路由",
  hermesMemory: "记忆 · 检索",
  advanced: "健康 · 日志 · 设置",
};

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [sidebarVisible, setSidebarVisible] = useAtom(appSidebarVisibleAtom);
  const activeTab = useActiveTopTab();
  const tabDef = TOP_TABS.find((tab) => tab.id === activeTab);
  const sideTitle = tabDef?.label ?? "工作台";
  const sideCaption = (activeTab && SIDE_CAPTIONS[activeTab]) || "对话 · 项目 · 智能体";
  const toggleLabel = sidebarVisible ? "隐藏左侧边栏" : "显示左侧边栏";

  return (
    <div className={s.shell} data-sidebar-visible={sidebarVisible ? "true" : "false"}>
      <div className={s.topbarSlot}>
        <AppTopBar />
      </div>
      <div className={s.railSlot}>
        <AppRail />
      </div>
      <div
        id="app-sidebar"
        className={s.sidebarSlot}
        aria-hidden={sidebarVisible ? undefined : true}
        inert={sidebarVisible ? undefined : true}
      >
        <div className={s.sideHead}>
          <div className={s.sideHeadText}>
            <span className={s.sideTitle}>{sideTitle}</span>
            <span className={s.sideSub}>{sideCaption}</span>
          </div>
          {sidebarVisible ? (
            <IconButton
              className={s.sideCollapse}
              variant="ghost"
              size="xs"
              aria-label={toggleLabel}
              aria-controls="app-sidebar"
              aria-expanded="true"
              title={toggleLabel}
              onClick={() => setSidebarVisible(false)}
            >
              <PanelLeftClose size={13} />
            </IconButton>
          ) : null}
        </div>
        <div className={s.sideBody}>
          <AppSidebar />
        </div>
      </div>
      <div className={s.mainSlot}>
        <ConnectionTargetNotice />
        {children}
        <ModelOnboardingDialog />
      </div>
      <div className={s.statusbarSlot}>
        <AppStatusBar />
      </div>
      <IconButton
        className={s.sidebarRestoreButton}
        data-visible={sidebarVisible ? "false" : "true"}
        variant="outline"
        size="xs"
        aria-label="显示左侧边栏"
        aria-controls="app-sidebar"
        aria-expanded={sidebarVisible ? "true" : "false"}
        aria-hidden={sidebarVisible ? true : undefined}
        disabled={sidebarVisible}
        tabIndex={sidebarVisible ? -1 : 0}
        title="显示左侧边栏"
        onClick={() => setSidebarVisible(true)}
      >
        <PanelLeftOpen size={12} />
      </IconButton>
    </div>
  );
}
