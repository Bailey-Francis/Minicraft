import { GameController } from "./game";
import { itemTypes } from "./items/itemTypes";
import { tileType } from "./map/tileTypes";

export interface GameObject {
    update(game: GameController): void;
}
export type Action =
| {type: "drop", item: itemTypes}
| {type: "transform", tile: tileType}
| {type: "playerdamage", amount: number}
| {type: "playerheal", amount: number}
| {type: "openinventory"}
| {type: "additem", item: itemTypes, amount: number}

export type Interaction = {
    readonly onbreak?: readonly Action[],
    readonly oncollide?: readonly Action[],
    readonly oninteract?: readonly Action[]
}

export type InteractionType = "onbreak" | "oncollide" | "oninteract";

export type position = 'middle'|'fixed'|'relative'|'middleBottom'|'fixedToMouse'|'fixedToHobarSlot';
export type posData = {type: position, pos: {x: number, y: number}, size: {w: number, h: number}}