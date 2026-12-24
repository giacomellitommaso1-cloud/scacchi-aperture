export const FILE_LITE: string[];
export const FILE_COMPLETO: { script: string; wasm: string };
export function copiaMotore(origine?: string, destinazione?: string): string[];
export function gzipRipetibile(dati: Uint8Array): Buffer;
export interface ManifestMotore {
  version: string;
  pieceBytes: number;
  script: { file: string; bytes: number; sha256: string };
  wasm: { file: string; bytes: number; sha256: string };
  pieces: { file: string; bytes: number; rawBytes: number; sha256: string }[];
  totalDownloadBytes: number;
}
export function preparaMotoreCompleto(origine?: string, destinazione?: string, byPezzo?: number): { rifatto: boolean; manifest: ManifestMotore };
