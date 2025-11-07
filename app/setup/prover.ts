import { getProver, type SnarkJSGroth16 } from "@railgun-community/wallet";
import { groth16 } from "snarkjs";

/**
 * Sets up the Groth16 proving system for browser environments using snarkjs.
 *
 * Must be invoked after the RAILGUN engine is initialized and before generating
 * private transaction proofs.
 */
export const setupBrowserGroth16 = async (): Promise<void> => {
    getProver().setSnarkJSGroth16(groth16 as SnarkJSGroth16);
};

