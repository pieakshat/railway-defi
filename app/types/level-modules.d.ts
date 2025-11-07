declare module "leveldown" {
    type LevelDownInstance = unknown;
    type LevelDownInitializer = (location: string) => LevelDownInstance;
    const leveldown: LevelDownInitializer;
    export default leveldown;
}

declare module "level-js" {
    export default class LevelJS {
        constructor(location: string);
    }
}

declare module "leveldown-nodejs-mobile" {
    export default class LeveldownNodejsMobile {
        constructor(location: string);
    }
}

