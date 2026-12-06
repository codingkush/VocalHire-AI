"use client";

import * as Menu from "@radix-ui/react-dropdown-menu";
import { Check, ChevronDown, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import styles from "./ModeToggle.module.css";

const options = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger className={styles.trigger} aria-label="Toggle theme">
        <span className={styles.icons} aria-hidden="true">
          <Sun className={styles.sun} size={17} />
          <Moon className={styles.moon} size={17} />
        </span>
        <ChevronDown className={styles.chevron} size={13} aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content className={styles.menu + " vh-motion-menu"} align="end" sideOffset={8} collisionPadding={12}>
          <Menu.Label className={styles.label}>Appearance</Menu.Label>
          <Menu.RadioGroup value={theme ?? ""} onValueChange={setTheme}>
            {options.map(({ value, label, icon: Icon }) => (
              <Menu.RadioItem key={value} value={value} className={styles.option}>
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
                <Menu.ItemIndicator className={styles.indicator}><Check size={16} aria-hidden="true" /></Menu.ItemIndicator>
              </Menu.RadioItem>
            ))}
          </Menu.RadioGroup>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}
