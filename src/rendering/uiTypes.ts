export const UI_TYPES = {
    healthBar: {
        src: "healthbar",
        sprite: {x: 0, y: 0},
        position: {
            type: 'fixed', 
            pos: {x: 0, y: 0},
            size: {w: 100, h: 10}
        },
        iscontainer: false,
        slots: {
            
        }
    },
    health: {
        src: "healthbar",
        sprite: {x:0, y: 1},
        position: {
            type: 'fixed', 
            pos: {x: 0, y: 0},
            size: {w: 100, h: 10}
        },
        iscontainer: false,
        slots: {
            
        }
    },
    hotbar: {
        src: "hotbar",
        sprite: {x: 0, y: 0},
        position: {
            type: 'middleBottom', 
            pos: {x: 0, y: 0},
            size: {w: 91, h: 16}
        },
        iscontainer: true,
        slots: {
            startPos: {x: 0, y: 0},
            startIndex: 0,
            maxSlots: 6,
            type: "rectangle",
            rowSize: 6,
            uniqueSlots: []
        }
    },
    hotbarselected: {
        src: "hotbarselected",
        sprite: {x: 0, y: 0},
        position: {
            type: 'fixedToHobarSlot', 
            pos: {x: 0, y: 0},
            size: {w: 16, h: 16}
        },
        iscontainer: false,
        slots: {
            
        }
    },
    playerinventory: {
        src: "inventory",
        sprite: {x: 0, y: 0},
        position: {
            type: 'middle', 
            pos: {x: 0, y: 0},
            size: {w: 91, h: 46}
        },
        iscontainer: true,
        slots: {
            startPos: {x: 0, y: 0},
            startIndex: 6,
            maxSlots: 24,
            type: "rectangle",
            rowSize: 6,
            uniqueSlots: []
        }
    },
    chestinventory: {
        src: "chestinventory",
        sprite: {x: 0, y: 0},
        position: {
            type: 'middle', 
            pos: {x: 0, y: 0},
            size: {w: 91, h: 46}
        },
        iscontainer: true,
        slots: {
            startPos: {x: 0, y: 0},
            startIndex: 0,
            maxSlots: 18,
            type: "rectangle",
            rowSize: 6,
            uniqueSlots: []
        }
    },
    craftinginventory: {
        src: "craftingtableinventory",
        sprite: {x: 0, y: 0},
        position: {
            type: 'middle', 
            pos: {x: 0, y: 0},
            size: {w: 46, h: 46}
        },
        iscontainer: true,
        slots: {
            startPos: {x: 0, y: 0},
            startIndex: 0,
            maxSlots: 9,
            type: "rectangle",
            rowSize: 3,
            uniqueSlots: []
        }
    },
    mouseinventory: {
        src: "items",
        sprite: {x: 0, y: 0},
        position: {
            type: 'fixedToMouse', 
            pos: {x: 0, y: 0},
            size: {w: 0, h: 0}
        },
        iscontainer: true,
        slots: {
            startPos: {x: 0, y: 0},
            startIndex: 0,
            maxSlots: 1,
            type: "rectangle",
            rowSize: 1,
            uniqueSlots: []
        }
    }
} as const

export type uiTypes = keyof typeof UI_TYPES
