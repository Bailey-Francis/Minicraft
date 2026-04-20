export const ITEM_TYPES = {
    axe: {
        name: "axe",
        sprite: {x: 0, y: 1},
        maxStack: 1,
        effectiveSpeedMult: 3
    },
    grass: {
        name: "grass",
        sprite: {x: 0, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    water: {
        name: "water",
        sprite: {x: 1, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    dirt: {
        name: "dirt",
        sprite: {x: 5, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    tree: {
        name: "tree",
        sprite: {x: 3, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    sand: {
        name: "sand",
        sprite: {x: 2, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    stone: {
        name: "stone",
        sprite: {x: 4, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    obsidian: {
        name: "obsidian",
        sprite: {x: 6, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    wood: {
        name: "wood",
        sprite: {x: 5, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    },
    chest: {
        name: "chest",
        sprite: {x: 6, y: 0},
        maxStack: 99,
        effectiveSpeedMult: 1
    }

} as const

export type itemTypes = keyof typeof ITEM_TYPES;