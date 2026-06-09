import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ToggleSwitch } from "../ui/ToggleSwitch";
import { SettingContainer } from "../ui/SettingContainer";
import { Input } from "../ui/Input";
import { useSettings } from "../../hooks/useSettings";

interface TranscriptionPrefixProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

export const TranscriptionPrefix: React.FC<TranscriptionPrefixProps> =
  React.memo(({ descriptionMode = "tooltip", grouped = false }) => {
    const { t } = useTranslation();
    const { getSetting, updateSetting, isUpdating } = useSettings();

    const prefix = getSetting("transcription_prefix") ?? "";
    const alwaysAdd = getSetting("transcription_prefix_enabled") ?? false;

    // Local buffer so we commit the text only on blur, not on every keystroke.
    const [localPrefix, setLocalPrefix] = useState(prefix);
    useEffect(() => {
      setLocalPrefix(prefix);
    }, [prefix]);

    return (
      <>
        <SettingContainer
          title={t("settings.advanced.transcriptionPrefix.label")}
          description={t("settings.advanced.transcriptionPrefix.description")}
          descriptionMode={descriptionMode}
          grouped={grouped}
          layout="stacked"
        >
          <Input
            type="text"
            value={localPrefix}
            onChange={(event) => setLocalPrefix(event.target.value)}
            onBlur={() => {
              if (localPrefix !== prefix) {
                updateSetting("transcription_prefix", localPrefix);
              }
            }}
            placeholder={t("settings.advanced.transcriptionPrefix.placeholder")}
            variant="compact"
            className="w-full"
          />
        </SettingContainer>
        <ToggleSwitch
          checked={alwaysAdd}
          onChange={(enabled) =>
            updateSetting("transcription_prefix_enabled", enabled)
          }
          isUpdating={isUpdating("transcription_prefix_enabled")}
          label={t("settings.advanced.transcriptionPrefix.alwaysLabel")}
          description={t("settings.advanced.transcriptionPrefix.alwaysDescription")}
          descriptionMode={descriptionMode}
          grouped={grouped}
        />
      </>
    );
  });

TranscriptionPrefix.displayName = "TranscriptionPrefix";
