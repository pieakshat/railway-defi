import { ArtifactStore } from "@railgun-community/wallet";

const ARTIFACT_STORAGE_PREFIX = "railgun-artifacts";

type ArtifactPayload =
    | {
        type: "string";
        value: string;
    }
    | {
        type: "binary";
        value: string;
    };

const encodeKey = (namespace: string, fullPath: string) => {
    return `${ARTIFACT_STORAGE_PREFIX}:${namespace}:${fullPath}`;
};

const ensureBrowserStorage = () => {
    if (typeof window === "undefined" || typeof window.localStorage === "undefined") {
        throw new Error("Artifact storage is only available in browser environments.");
    }
    return window.localStorage;
};

/**
 * Creates an artifact store backed by browser localStorage.
 *
 * Artifacts are cached with base64 encoding when binary data is provided.
 *
 * @param namespace - Storage namespace for isolating artifact entries.
 * @returns An {@link ArtifactStore} implementation suitable for browser builds.
 */
export const createArtifactStore = (namespace: string) => {
    const storage = ensureBrowserStorage();

    const toBase64 = (data: Uint8Array) => {
        let binary = "";
        const chunkSize = 0x8000;
        for (let i = 0; i < data.length; i += chunkSize) {
            const chunk = data.subarray(i, i + chunkSize);
            binary += String.fromCharCode(...chunk);
        }
        return btoa(binary);
    };

    const fromBase64 = (value: string) => {
        const binary = atob(value);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) {
            bytes[i] = binary.charCodeAt(i);
        }
        return bytes;
    };

    const get = async (fullPath: string) => {
        const payloadRaw = storage.getItem(encodeKey(namespace, fullPath));
        if (payloadRaw == null) {
            return null;
        }

        try {
            const payload = JSON.parse(payloadRaw) as ArtifactPayload;
            if (payload.type === "string") {
                return payload.value;
            }

            const bytes = fromBase64(payload.value);
            if (typeof Buffer !== "undefined") {
                return Buffer.from(bytes);
            }
            return bytes as unknown as Buffer;
        } catch (error) {
            console.warn("Failed to parse artifact payload", error);
            return null;
        }
    };

    const store = async (dir: string, path: string, item: string | Uint8Array) => {
        const fullPath = dir ? `${dir}/${path}` : path;
        const payload: ArtifactPayload =
            typeof item === "string"
                ? {
                    type: "string",
                    value: item,
                }
                : {
                    type: "binary",
                    value: toBase64(item),
                };
        storage.setItem(encodeKey(namespace, fullPath), JSON.stringify(payload));
    };

    const exists = async (fullPath: string) => {
        return storage.getItem(encodeKey(namespace, fullPath)) != null;
    };

    return new ArtifactStore(get, store, exists);
};

