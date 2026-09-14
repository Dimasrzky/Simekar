export function isVideoSrc(src: string): boolean {
  return /\.(mov|mp4|webm)$/i.test(src);
}
