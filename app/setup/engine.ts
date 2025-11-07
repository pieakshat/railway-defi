import { startRailgunEngine, stopRailgunEngine } from "@railgun-community/wallet";
import type { POIList } from "@railgun-community/shared-models";

import { createArtifactStore } from "./artifacts";
import { createWebDatabase } from "./db";

const DEFAULT_WALLET_SOURCE = "quickstart demo";
const DEFAULT_DB_PATH = "./engine.db";
const DEFAULT_ARTIFACTS_NAMESPACE = "artifacts-directory";
const DEFAULT_POI_NODE = "https://ppoi-agg.horsewithsixlegs.xyz";

type InitializeEngineArgs = {
    walletSource?: string;
    dbPath?: string;
    artifactsNamespace?: string;
    poiNodes?: string[];
    customPOILists?: POIList[];
    skipMerkletreeScans?: boolean;
    shouldDebug?: boolean;
    useNativeArtifacts?: boolean;
    verboseScanLogging?: boolean;
};

let engineInitialized = false;
let beforeUnloadListenerAttached = false;

const assertBrowserEnvironment = () => {
    if (typeof window === "undefined") {
        throw new Error("initializeEngine must be run in a browser environment.");
    }
};

const registerShutdownHandler = () => {
    if (beforeUnloadListenerAttached) {
        return;
    }

    window.addEventListener("beforeunload", () => {
        void shutdownEngine();
    });
    beforeUnloadListenerAttached = true;
};

const resolveWalletSource = (walletSource?: string) => {
    const source = (walletSource ?? DEFAULT_WALLET_SOURCE).toLowerCase();
    if (source.length > 16) {
        throw new Error("walletSource must be 16 characters or fewer.");
    }
    return source;
};

/**
 * Initializes the RAILGUN Privacy Engine for browser environments.
 *
 * Sets up wallet identification, LevelDB-backed storage, artifact caching, and POI verification.
 * The engine is started exactly once; subsequent calls no-op until {@link shutdownEngine} is invoked.
 *
 * @param args - Optional configuration overrides.
 */
export const initializeEngine = async (args?: InitializeEngineArgs): Promise<void> => {
    if (engineInitialized) {
        return;
    }

    assertBrowserEnvironment();

    const walletSource = resolveWalletSource(args?.walletSource);
    const dbPath = args?.dbPath ?? DEFAULT_DB_PATH;
    const artifactsNamespace = args?.artifactsNamespace ?? DEFAULT_ARTIFACTS_NAMESPACE;
    const poiNodeURLs = args?.poiNodes ?? [DEFAULT_POI_NODE];
    const customPOILists = args?.customPOILists ?? [];
    const skipMerkletreeScans = args?.skipMerkletreeScans ?? false;
    const shouldDebug = args?.shouldDebug ?? true;
    const useNativeArtifacts = args?.useNativeArtifacts ?? false;
    const verboseScanLogging = args?.verboseScanLogging ?? true;

    const db = createWebDatabase(dbPath);
    const artifactStore = createArtifactStore(artifactsNamespace);

    await startRailgunEngine(
        walletSource,
        db,
        shouldDebug,
        artifactStore,
        useNativeArtifacts,
        skipMerkletreeScans,
        poiNodeURLs,
        customPOILists,
        verboseScanLogging
    );

    engineInitialized = true;
    registerShutdownHandler();
};

/**
 * Shuts down the RAILGUN Privacy Engine if it is running.
 */
export const shutdownEngine = async () => {
    if (!engineInitialized) {
        return;
    }

    await stopRailgunEngine();
    engineInitialized = false;
};

