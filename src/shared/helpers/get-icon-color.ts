export function getIconColor(hex: string) {
  const rgbValue = Number.parseInt(hex.slice(1), 16);
  const red = (rgbValue >> 16) & 255;
  const green = (rgbValue >> 8) & 255;
  const blue = rgbValue & 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2 / 255;
  const chroma = (max - min) / 255;

  if (lightness < 0.2 && chroma < 0.08) {
    return '#ffffff';
  }

  return hex;
}
