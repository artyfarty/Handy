import React from "react";
import { useTranslation } from "react-i18next";
import { ToggleSwitch } from "../ui/ToggleSwitch";
import { useSettings } from "../../hooks/useSettings";

interface MinimizeToTrayProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

export const MinimizeToTray: React.FC<MinimizeToTrayProps> = React.memo(
  ({ descriptionMode = "tooltip", grouped = false }) => {
    const { t } = useTranslation();
    const { getSetting, updateSetting, isUpdating } = useSettings();

    const minimizeToTray = getSetting("minimize_to_tray") ?? false;

    return (
      <ToggleSwitch
        checked={minimizeToTray}
        onChange={(enabled) => updateSetting("minimize_to_tray", enabled)}
        isUpdating={isUpdating("minimize_to_tray")}
        label={t("settings.advanced.minimizeToTray.label")}
        description={t("settings.advanced.minimizeToTray.description")}
        descriptionMode={descriptionMode}
        grouped={grouped}
        tooltipPosition="bottom"
      />
    );
  },
);

MinimizeToTray.displayName = "MinimizeToTray";
