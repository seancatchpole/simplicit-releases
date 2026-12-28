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
 * The self-intersection check (crates/simplicit-engine/src/intersections.rs, the same pairs as
 * `findSelfIntersections`) on an indexed mesh, answering with its report as JSON.
 */
export function check_self_intersections(positions: Float32Array, indices: Uint32Array, max_examples: number): string;

/**
 * The engine version, so the page can tell which build it loaded.
 */
export function engine_version(): string;

export function initThreadPool(num_threads: number): Promise<any>;

/**
 * A print check on an exported mesh (crates/simplicit-engine/src/print_checks.rs: the overhang
 * map or the wall thickness rays) for an encoded request (src/print-check-protocol.js),
 * answering with the encoded report and arrays.
 */
export function print_check(request: Uint8Array): Uint8Array;

/**
 * Repair mesh (crates/simplicit-engine/src/repair.rs) for a triangle soup in mm at a detail
 * level (fast, balanced or fine), answering with the bytes `decodeRepair` reads.
 */
export function repair_mesh(positions: Float32Array, detail: string): Uint8Array;

/**
 * Slices the lattice an encoded request describes (crates/simplicit-engine/src/slices.rs,
 * `options.slices`) without building its mesh. `take(bytes, fraction)` gets the file in pieces of
 * about 1 MB, in order, and empty ones that only report progress. Answers with the report as JSON.
 */
export function slice_file(request: Uint8Array, take: Function): string;

/**
 * The voxel elasticity solve (crates/simplicit-engine/src/fea.rs) for an encoded request
 * (src/fea-protocol.js), answering with the encoded result.
 */
export function solve_elastic(request: Uint8Array): Uint8Array;

export class wbg_rayon_PoolBuilder {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    build(): void;
    numThreads(): number;
    receiver(): number;
}

export function wbg_rayon_start_worker(receiver: number): void;

/**
 * An STL or 3MF file of an indexed mesh moved by `offset` (mm), as the desktop app saves it
 * (crates/simplicit-engine/src/export.rs): the STL byte for byte the file `binarySTL` writes, the
 * 3MF holding exactly the files `mesh3MF` packs. `surface_components` goes in the 3MF's
 * description.
 */
export function write_mesh_file(format: string, positions: Float32Array, indices: Uint32Array, offset: Float64Array, name: string, surface_components: number): Uint8Array;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly analyze_surface: (a: number, b: number) => [number, number];
    readonly build: (a: number, b: number) => [number, number];
    readonly check_self_intersections: (a: number, b: number, c: number, d: number, e: number) => [number, number, number, number];
    readonly engine_version: () => [number, number];
    readonly print_check: (a: number, b: number) => [number, number, number, number];
    readonly repair_mesh: (a: number, b: number, c: number, d: number) => [number, number, number, number];
    readonly slice_file: (a: number, b: number, c: any) => [number, number, number, number];
    readonly solve_elastic: (a: number, b: number) => [number, number];
    readonly write_mesh_file: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number) => [number, number, number, number];
    readonly __wbg_wbg_rayon_poolbuilder_free: (a: number, b: number) => void;
    readonly initThreadPool: (a: number) => any;
    readonly wbg_rayon_poolbuilder_build: (a: number) => void;
    readonly wbg_rayon_poolbuilder_numThreads: (a: number) => number;
    readonly wbg_rayon_poolbuilder_receiver: (a: number) => number;
    readonly wbg_rayon_start_worker: (a: number) => void;
    readonly memory: WebAssembly.Memory;
    readonly __wbindgen_exn_store: (a: number) => void;
    readonly __externref_table_alloc: () => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __externref_table_dealloc: (a: number) => void;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_thread_destroy: (a?: number, b?: number, c?: number) => void;
    readonly __wbindgen_start: (a: number) => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput, memory?: WebAssembly.Memory, thread_stack_size?: number }} module - Passing `SyncInitInput` directly is deprecated.
 * @param {WebAssembly.Memory} memory - Deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput, memory?: WebAssembly.Memory, thread_stack_size?: number } | SyncInitInput, memory?: WebAssembly.Memory): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput>, memory?: WebAssembly.Memory, thread_stack_size?: number }} module_or_path - Passing `InitInput` directly is deprecated.
 * @param {WebAssembly.Memory} memory - Deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput>, memory?: WebAssembly.Memory, thread_stack_size?: number } | InitInput | Promise<InitInput>, memory?: WebAssembly.Memory): Promise<InitOutput>;
