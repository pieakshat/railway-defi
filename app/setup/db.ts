// Setup for Web builds.
import LevelDB from "level-js";

/**
 * Creates a new web database instance at the specified location path
 * @param dbLocationPath - The file system path where the database will be created
 * @returns A new LevelDB database instance
 * @remarks This function initializes a new LevelDB database at the specified path
 * and provides basic database functionality through the returned instance.
 * @example
 * const db = createWebDatabase('./data/mydb');
 */
export const createWebDatabase = (dbLocationPath: string) => {
    indexedDB.databases;
    console.log("Creating local database at path: ", dbLocationPath);
    const db = new LevelDB(dbLocationPath);
    return db;
};

/**
 * Placeholder helper for Node builds. Install the optional `leveldown` dependency
 * and implement this utility when targeting a Node runtime.
 *
 * @param _dbLocationPath - The file system path where the database will be created
 */
export const createNodeDatabase = (_dbLocationPath: string) => {
    throw new Error("createNodeDatabase is not available in browser builds.");
};

/**
 * Placeholder helper for React Native builds. Install the optional
 * `leveldown-nodejs-mobile` dependency and implement this utility when targeting
 * React Native.
 *
 * @param _dbLocationPath - The file system path where the database will be stored
 */
export const createNativeDatabase = async (_dbLocationPath: string) => {
    throw new Error("createNativeDatabase is not available in browser builds.");
};