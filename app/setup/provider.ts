import type { FallbackProviderJsonConfig } from "@railgun-community/shared-models";
import { NETWORK_CONFIG } from "@railgun-community/shared-models";
import { loadProvider } from "@railgun-community/wallet";

import { TEST_NETWORK } from "../config/constants";

const DEFAULT_PROVIDER_URL = "http://127.0.0.1:8600";
const DEFAULT_POLLING_INTERVAL_MS = 1000 * 60 * 5;

type ProviderInfo = {
    provider: string;
    priority: number;
    weight: number;
    maxLogsPerBatch: number;
};

export const getProviderInfo = (providerUrl: string): ProviderInfo => {
    return {
        provider: providerUrl,
        priority: 3,
        weight: 2,
        maxLogsPerBatch: 1,
    };
};

/**
 * Loads the RAILGUN engine provider configuration for the active test network.
 *
 * @param providerUrl - Optional RPC endpoint to use; defaults to a local fork.
 * @param pollingInterval - Optional polling interval in milliseconds; defaults to 5 minutes.
 */
export const loadEngineProvider = async (
    providerUrl: string = DEFAULT_PROVIDER_URL,
    pollingInterval: number = DEFAULT_POLLING_INTERVAL_MS
) => {
    const providerConfig: FallbackProviderJsonConfig = {
        chainId: NETWORK_CONFIG[TEST_NETWORK].chain.id,
        providers: [getProviderInfo(providerUrl)],
    };

    await loadProvider(providerConfig, TEST_NETWORK, pollingInterval);
};

