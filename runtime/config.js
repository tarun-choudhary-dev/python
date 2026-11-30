// Runtime downloads are isolated here. These files are assets, never an execution API.
import { PYTHON_PACKAGES } from './packages.js';
export const PYODIDE_VERSION = '0.29.3';
export const RUNTIME_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
export const RUNTIME_FILES = ['pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'];
// SHA-256 digests of the pinned runtime files, checked after download when WebCrypto is available.
// A CDN or cache serving altered bytes fails initialization instead of loading a modified runtime.
export const RUNTIME_SHA256 = Object.freeze({
  'pyodide.js': '718d40f1c015dd25ec724cc8fc4e2325d6a45a92ae225121ff6953f224a16f72',
  'pyodide.asm.js': '1263f02b5b26099b96112378156f242dd98b39a8201ba7765e5fe3d455c5ce91',
  'pyodide.asm.wasm': 'e2f4ee75b325e35eb31bfb8c613d4dd5098f5502c156a97847686875b5025480',
  'python_stdlib.zip': '4298b6ee445cb724c3973437da47789752b9e6ff4e26619026b283ec801fc46b',
  'pyodide-lock.json': '3256ffc76388de0e37f4b34d42ab484268d1afc675179ff97b2a5bb14f84ccac',
});
// Sent with initialization so the host, sandbox Worker and Python helpers use
// the same values. Character limits count JavaScript UTF-16 code units.
export const LIMITS = Object.freeze({
  sourceChars: 100_000, filenameChars: 240, outputChars: 100_000,
  errorChars: 100_000, fatalErrorChars: 1000, diagnosticCount: 4,
  diagnosticFieldChars: 100_000, packageErrorChars: 500, packageCount: PYTHON_PACKAGES.length,
  runtimePackageCount: 256, packageNameChars: Math.max(...PYTHON_PACKAGES.map(item => item.id.length)),
  tokenCount: 1500, tokenValueChars: 1000, astNodeCount: 500,
  astFieldCount: 8, codeObjectCount: 40, codeDepth: 12,
  codeMetadataCount: 200, metadataNameChars: 240, metadataConstantChars: 120,
  instructionCount: 4000, instructionArgChars: 200,
  analysisFieldChars: 100_000, resultChars: 4_000_000,
  executionTimeoutMs: 15_000, loadTimeoutMs: 120_000, packageLoadTimeoutMs: 120_000,
});
export const EXECUTION_TIMEOUT_MS = LIMITS.executionTimeoutMs;
export const LOAD_TIMEOUT_MS = LIMITS.loadTimeoutMs;
export const PACKAGE_LOAD_TIMEOUT_MS = LIMITS.packageLoadTimeoutMs;
export const MAX_SOURCE_CHARS = LIMITS.sourceChars;
export const MAX_OUTPUT_CHARS = LIMITS.outputChars;
