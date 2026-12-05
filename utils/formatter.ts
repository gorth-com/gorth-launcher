/** Full local date/time, preserving the display used by history and downloads. */
export function formatDateTime(value: Date | number, locale?: string): string {
  const date = value instanceof Date ? value : new Date(value);
  return date.toLocaleString(locale);
}

/** Instance files retain their fixed KB/MB precision (including large backups). */
export function formatInstanceFileSize(value: number): string {
  return value < 1024
    ? `${value} B`
    : value < 1024 ** 2
      ? `${(value / 1024).toFixed(1)} KB`
      : `${(value / 1024 ** 2).toFixed(1)} MB`;
}

/** Elapsed play time in milliseconds, displayed as hours and minutes. */
export function formatDuration(milliseconds: number): string {
  const minutes = Math.floor(milliseconds / 60_000);
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours} giờ ${minutes % 60} phút` : `${minutes} phút`;
}
export function formatPlayTime(milliseconds: number, hours = false): string {
  return hours
    ? (milliseconds / 3600000).toFixed(1) + " h"
    : formatDuration(milliseconds);
}

/** Total minutes; unlike formatDuration, does not convert minutes to hours. */
export function formatMinutes(milliseconds: number, unit = "phút"): string {
  return `${Math.floor(milliseconds / 60_000)} ${unit}`;
}

export function formatTransferRate(bytesPerSecond: number): string {
  return `${(bytesPerSecond / 1024 ** 2).toFixed(2)} MB/s`;
}

export function formatRemainingTime(seconds: number): string {
  return `${Math.ceil(seconds)} giây`;
}

/** Clock and file operations stay with the caller; this only formats a value. */
export function formatFilenameTimestamp(value: Date | number): string {
  const date = value instanceof Date ? value : new Date(value);
  return date.toISOString().replace(/[:.]/g, "-");
}
