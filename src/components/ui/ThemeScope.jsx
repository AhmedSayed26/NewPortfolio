"use client";

import { useTheme } from "@/hooks/useTheme";

/**
 * A block with its own data-theme, so it keeps the theme's base colours while
 * the page tone (layout/ScrollSpy) shifts around it.
 */
export default function ThemeScope({ as: Tag = "div", children, ...rest }) {
  const theme = useTheme();
  return (
    <Tag data-theme={theme} suppressHydrationWarning {...rest}>
      {children}
    </Tag>
  );
}
