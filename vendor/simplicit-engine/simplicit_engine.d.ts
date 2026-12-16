/* tslint:disable */
/* eslint-disable */

/**
 * The finite cell analysis of a closed surface (crates/simplicit-engine/src/fcm.rs), which the
 * browser engine does not have, for an encoded study (src/surface-fea.js).
 */
export function analyze_surface(request: Uint8Array): Uint8Array;

/**
 * Builds the lattice an encoded request describes (`encodeEngineRequest`) and answers with the
 * encoded response (`decodeEngineResponse`): status built, unsupported, error or cancelled.
 * A request naming a part (`options.part`) reuses what the session kept, exactly as the desktop
 * app does; without one it builds from scratch, as `simplicit_engine::build_bytes` does.
 */
export function build(request: Uint8Array): Uint8Array;

/**
 * The engine version, so the page can tell which build it loaded.
 */
export function engine_version(): string;

/**
 * Repair mesh (crates/simplicit-engine/src/repair.rs) for a triangle soup in mm at a detail
 * level (fast, balanced or fine), answering with the bytes `decodeRepair` reads.
 */
export function repair_mesh(positions: Float32Array, detail: string): Uint8Array;

/**
 * The voxel elasticity solve (crates/simplicit-engine/src/fea.rs) for an encoded request
 * (src/fea-protocol.js), answering with the encoded result.
 */
export function solve_elastic(request: Uint8Array): Uint8Array;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly analyze_surface: (a: number, b: number) => [number, number];
    readonly build: (a: number, b: number) => [number, number];
    readonly engine_version: () => [number, number];
    readonly repair_mesh: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly solve_elastic: (a: number, b: number) => [number, number];
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
