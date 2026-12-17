// Tipi per scripts/build-size.mjs (usato dal test TypeScript).
export const KB: number;
export const LIMITS: { firstLoadGzip: number; screenJsGzip: number; boardJsGzip: number };
export function gzipSize(buf: Uint8Array): number;
export interface LazyChunk {
  file: string;
  gzipBytes: number;
  board: boolean;
  limitBytes: number;
}
export interface BuildSizeReport {
  generatedAt: string;
  gzipLevel: number;
  limits: { firstLoadBytes: number; screenJsBytes: number; boardJsBytes: number };
  firstLoad: { totalGzipBytes: number; htmlGzipBytes: number; files: string[] };
  lazyJs: LazyChunk[];
  files: { file: string; bytes: number; gzipBytes: number }[];
  violations: string[];
  ok: boolean;
}
export function measureBuild(distDir: string): BuildSizeReport;
