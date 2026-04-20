import {TILE_TYPES, tileType} from "./tileTypes.ts"
import { Interaction } from "../interfaces.ts";
import { uiTypes } from "../rendering/uiTypes.ts";
import { InventoryController } from "../inventory/inventoryController.ts";

export class Tile{

    type: tileType;
    walkable: boolean;
    src: string;
    public interactions?: Interaction;
    public sprite: {x: number, y: number};
    public hardness: number;
    public breakage:number = 0;
    public tileInventory: number
    public ui? : uiTypes

    constructor(type: tileType, invController: InventoryController) {
        const config = TILE_TYPES[type];

        this.src = config.src
        this.type = type;
        this.walkable = config.walkable;
        this.interactions = config.interactions;
        this.sprite = config.sprite;
        this.hardness = config.hardness;
        this.tileInventory = -1;
        if(config.hasInventory) this.tileInventory = invController.initInventory(config.invslots)
        if(config.ui) this.ui = config.ui
    }

    public setBreakage(value: number){
        this.breakage+=value;
    }

    public resetBreakage(){
        this.breakage = 0;
    }
}

