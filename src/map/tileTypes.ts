export const TILE_TYPES = {
    grass_tile: {
        src: "tiles",
        walkable: true,
        sprite: {x: 6, y: 22},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "grass"},
                {type: "transform", tile: "dirt_tile"}
                ],
            oncollide: [

            ],
            oninteract: [

            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    wall_tile: {
        src: "tiles",
        walkable: false,
        sprite: {x: 0, y: 0},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "obsidian"},
                {type: "transform", tile: "grass_tile"}
                ],
            oncollide: [
                
            ],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    water_tile: {
        src: "tiles",
        walkable: false,
        sprite: {x: 1, y: 6},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "water"},
                {type: "transform", tile: "water_tile"}
            ],
            oncollide: [],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    dirt_tile: {
        src: "tiles",
        walkable:true,
        sprite: {x: 5, y: 22},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "dirt"},
                {type: "transform", tile: "stone_tile"}
                ],
            oncollide: [
                
            ],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    tree_tile: {
        src: "tiles",
        walkable:false,
        sprite: {x: 10, y: 12},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "wood"},
                {type: "transform", tile: "grass_tile"}
                ],
            oncollide: [
                
            ],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    sand_tile: {
        src: "tiles",
        walkable: true,
        sprite: {x: 7, y: 4},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "sand"},
                {type: "transform", tile: "stone_tile"}
                ],
            oncollide: [
                
            ],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    stone_tile: {
        src: "tiles",
        walkable: true,
        sprite: {x: 16, y: 0},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "stone"},
                {type: "transform", tile: "obsidian_tile"}
                ],
            oncollide: [
                
            ],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    obsidian_tile: {
        src: "tiles",
        walkable: false,
        sprite: {x: 1, y: 8},
        hardness: -1,
        interactions: {
            onbreak: [],
            oncollide: [
                {type: "playerdamage", amount: -10}
            ],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    wood_tile: {
        src: "tiles",
        walkable: true,
        sprite: {x: 5, y: 0},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "wood"},
                ],
            oncollide: [
                
            ],
            oninteract: [
                
            ]
        },
        hasInventory: false,
        invslots: 0,
        ui: null,
    },
    chest_tile: {
        src: "tiles",
        walkable: false,
        sprite: {x: 15, y: 24},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "chest"}
            ],
            oncollide: [
                
            ],
            oninteract: [
                {type: "openinventory"},
            ]
        },
        hasInventory: true,
        invslots: 18,
        ui: "chestinventory",
    },
    crafting_table_tile: {
        src: "tiles",
        walkable: false,
        sprite: {x: 16, y: 24},
        hardness: 50,
        interactions: {
            onbreak: [
                {type: "drop", item: "chest"}
            ],
            oncollide: [

            ],
            oninteract: [
                {type: "openinventory"},
            ]
        },
        hasInventory: true,
        invslots: 9,
        ui: "craftinginventory",
    }
} as const

export type tileType = keyof typeof TILE_TYPES;

export const TOOL_EFFICACIES = {
    axe: [
        "tree_tile", "wood_tile"
    ],
    shovel: [
        "sand_tile", "dirt_tile"
    ],
    pickaxe: [
        "stone_tile", "obsidian_tile"
    ]
} as const

export type toolEfficacies = keyof typeof TOOL_EFFICACIES