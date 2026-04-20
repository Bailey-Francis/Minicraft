import { InventoryController } from "../inventory/inventoryController.ts";
import { tileType } from "./tileTypes.ts"
import { Tile } from "./tiles"

export const mapGrid: tileType[][] = [
    ["water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "water_tile", "water_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "sand_tile", "grass_tile", "crafting_table_tile", "tree_tile", "grass_tile", "tree_tile", "tree_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "sand_tile", "grass_tile", "chest_tile", "grass_tile", "chest_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile"],
    ["water_tile", "sand_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile"],
    ["water_tile", "sand_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile"],
    ["water_tile", "sand_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "tree_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile"],
    ["water_tile", "sand_tile", "sand_tile", "grass_tile", "grass_tile","grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile",  "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile"],
    ["water_tile", "sand_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "sand_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "water_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile", "grass_tile", "water_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "grass_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile"],
    ["water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile", "water_tile"]
]
export class GameMap{

    public tiles:Tile[][];
    public tileSize:number;
    public brokenTiles = new Set<string>()
    invController: InventoryController;

    constructor(size: number, invController: InventoryController){
        this.invController = invController
        this.tiles = mapGrid.map(row =>
        row.map(type => new Tile(type, this.invController)));
        this.tileSize = size;
    }

    public update(x:number, y:number, type:tileType){
        this.tiles[y][x] = new Tile(type, this.invController)
    }

    public getTile(x:number, y:number){
        return this.tiles[y][x]
    }

    public resetBrokenTile(pos: {x:number, y:number}){
        this.tiles[pos.y][pos.x].resetBreakage();
    }

    public setBreakage(pos: {x:number, y: number}, value:number){
        if(this.tiles[pos.y][pos.x].hardness == -1) return;
        this.brokenTiles.add(`${pos.x},${pos.y}`)
        if(this.tiles[pos.y][pos.x].breakage + value < this.tiles[pos.y][pos.x].hardness){
            this.tiles[pos.y][pos.x].setBreakage(value);
        }else{
            this.tiles[pos.y][pos.x].breakage = this.tiles[pos.y][pos.x].hardness
        }
    }

    public checkBreakage(pos: {x:number, y:number}){
        const tile = this.tiles[pos.y][pos.x]
        if (tile.breakage == tile.hardness){
            return true;
        }else{
            return false;
        }
    }

}