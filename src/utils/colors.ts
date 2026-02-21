/**
 * @fileoverview Color utilities and palette generation
 */

import type { ColorPalette } from "../types";
import { COLOR_START } from "../constants";

/**
 * Convert HSL values to hex color code
 * @param h - Hue (0-360)
 * @param s - Saturation (0-100)
 * @param l - Lightness (0-100)
 * @returns Hex color string (e.g., "#ffffff")
 */
export function hexFromHSL(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (x: number) =>
    Math.round(x * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`;
}

/**
 * Generate unique vibrant colors using golden ratio distribution
 * Uses internal counter to ensure different colors each time
 */
let colorIndex = 0;
export function generateNodeColor(): string {
  const GOLDEN_RATIO = 137.508;
  const hue = (colorIndex++ * GOLDEN_RATIO) % 360;
  return hexFromHSL(hue, 75, 58); // saturated, mid-lightness
}

/**
 * Reset color generator index (useful for testing/reimporting)
 */
export function resetColorIndex(): void {
  colorIndex = 0;
}

/**
 * Parse hex color to RGB values
 * @param hex - Hex color string (e.g., "#ffffff")
 * @returns RGB object
 */
function parseHexToRgb(hex: string): { r: number; g: number; b: number } {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

/**
 * Convert RGB to HSL and extract hue
 * @param r - Red value (0-255)
 * @param b - Blue value (0-255)
 * @returns Hue value (0-360)
 */
function rgbToHue(r: number, b: number): number {
  return ((Math.atan2(b - 128, r - 128) * 180) / Math.PI + 360) % 360;
}

/**
 * Get a complete color palette for a node based on accent color
 * Generates background tint and text color from the accent color's hue
 * @param accentColor - Hex color string
 * @returns ColorPalette with accent, background, and text colors
 */
export function getNodePalette(accentColor: string): ColorPalette {
  const { r, b } = parseHexToRgb(accentColor);
  const backgroundColor = `rgba(${r},${parseHexToRgb(accentColor).g},${b},0.12)`;
  const hue = rgbToHue(r, b);
  const textColor = hexFromHSL(hue, 60, 82);

  return {
    accent: accentColor,
    bg: backgroundColor,
    text: textColor,
  };
}

/**
 * Get palette for a specific node
 * Handles start nodes and nodes with custom colors
 * @param nodeColor - Node's color hex string
 * @param isStart - Whether this is the start node
 * @returns ColorPalette
 */
export function getPaletteForNode(
  nodeColor: string | undefined,
  isStart: boolean,
): ColorPalette {
  const accentColor = isStart ? COLOR_START : nodeColor || "#3b82f6";
  return getNodePalette(accentColor);
}

/**
 * Generate node icon from label
 * Returns first 1-2 initials as uppercase letters
 * @param label - Node label text
 * @returns 1-2 character icon string
 */
export function generateNodeIcon(label: string): string {
  const words = label.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return label.slice(0, 2).toUpperCase();
}
