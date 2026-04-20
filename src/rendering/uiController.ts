import { UI_TYPES, uiTypes } from "./uiTypes";
import {INV_SLOT_SIZE} from "../game.ts"
import { posData } from "../interfaces.ts";

export class UIController {
    public UIs: Record<string, UI> = {}
    public renderUI: uiTypes[];

    constructor(){
        this.renderUI = [];
    }

    public initUI(ui: uiTypes, pos: {x:number, y: number}, scale: {w:number, h:number}, data: any){
        this.UIs[ui] = new UI(ui, scale, pos, data)
    }

    public toggleUI(ui: uiTypes){
        if(this.renderUI.some(u => u === ui)){
            this.closeUI(ui)
        }else{
            this.openUI(ui)
        }
    }

    public openUI(ui: uiTypes){
        this.renderUI.push(ui) 
    }

    public closeUI(ui: uiTypes){
        this.renderUI = this.renderUI.filter(k => k !== ui)
    }

    public updateUIPos(ui: uiTypes, pos: {x:number, y:number}){
        this.closeUI(ui);
        this.UIs[ui].pos = pos;
        this.openUI(ui)
    }

    public setSize(ui: uiTypes, size: {w: number, h: number}){
        this.UIs[ui].size = size;
    }
}

class UI {
    src: string;
    sprite: {x:number, y:number};
    size: {w:number, h:number};
    scale: {w:number, h:number};
    pos: {x:number, y:number};
    posData: posData;
    type: uiTypes;
    data: any;
    isContainer: boolean;
    slotData: any;
    slots: Slot[] = []

    constructor(type: uiTypes, scale: {w:number, h:number}, pos: {x:number, y:number}, data: any) {
        const config = UI_TYPES[type];
        this.src = config.src;
        this.sprite = config.sprite
        this.size = config.position.size
        this.scale = scale;
        this.pos = pos;
        this.posData = config.position;
        this.type = type
        this.data = data;
        this.isContainer = config.iscontainer
        this.slotData = config.slots
        if(this.slotData.type === "rectangle"){
            for(let i = 0; i < this.slotData.maxSlots; i++){
                this.setSlots(i, i+this.slotData.startIndex, this.slotData.startPos, this.slotData.rowSize)
            }
        }
    }

    private setSlots(slotnum: number, index: number, startPos: {x: number, y: number}, rowSize: number){
        const slotPos = {x: startPos.x + this.pos.x, y: startPos.y + this.pos.y}
        const x = slotPos.x + this.scale.w + ((slotnum % rowSize) * (INV_SLOT_SIZE * this.scale.w))
        const y = slotPos.y + this.scale.h + Math.floor(slotnum / rowSize) * INV_SLOT_SIZE * this.scale.h
        this.slots.push({index: index, x: x, y: y, w: INV_SLOT_SIZE * this.scale.w, h: INV_SLOT_SIZE * this.scale.h})
    }

    public setData(data: any){
        this.data = data;
    }

    public adjustSize(change: {x:number, y:number}){
        this.size.w+=change.x;
        this.size.h+=change.y
    }

    public setSize(size: {w: number, h: number}){
        this.size = size;
    }

    public getInventorySlotPos(slot: number, slotsize: number, itemsize: number){
        const slotXY = {x: slot % this.slotData.rowSize, y: Math.floor(slot / this.slotData.rowSize)}
        const start = {x: Math.floor(this.pos.x + 1*this.scale.w + 15*slotXY.x*this.scale.w), y: Math.floor(this.pos.y + 1*this.scale.h + 15*slotXY.y*this.scale.h)}
        return {x: start.x + Math.floor((slotsize-itemsize)/2*this.scale.w), y: start.y + Math.floor((slotsize-itemsize)/2*this.scale.h)}
    }
}

type Slot = {
    index: number,
    x: number,
    y: number,
    w: number,
    h: number
}