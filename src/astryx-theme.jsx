import React from 'react';
import { Theme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';

// Keep the pixel room's established palette and typography in our local CSS.
// Theme provides the accessible primitives; the site owns visual identity.
export function InterfaceTheme({ children }) {
  return <Theme theme={neutralTheme} mode="dark">{children}</Theme>;
}
