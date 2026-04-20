import { ITEM_TYPES, itemTypes } from "../items/itemTypes";
import { Inventory } from "./inventory";

export class InventoryController {
    public Inventories: Record<number, Inventory> = {}
    public invCount: number;

    constructor(){
        this.invCount = 0;
    }

    public initInventory(maxslots: number){
        const id = this.invCount
        this.Inventories[this.invCount] = new Inventory(maxslots)
        this.invCount+=1;
        return id
    }

    public setItem(item: itemTypes|null, quantity: number, index: number, slot: number){
        this.Inventories[index].slots[slot].setItem(item, quantity)
    }

    public addItem(type: itemTypes, quantity: number, inventory: number){
        this.Inventories[inventory].addItem(type, quantity)
    }

    public getInventory(inventory: number){
        return this.Inventories[inventory]
    }

    public adjustQuantity(inventory: number, slot: number, quantity: number){
        this.Inventories[inventory].adjustQuantity(slot, quantity)
    }

    public removeItem(inventory: number, slot: number){
        this.Inventories[inventory].removeItem(slot)
    }

    public hasItem(inventory: number, slot:number){
        return(!!this.Inventories[inventory].slots[slot].type)
    }

    public placeItemInSlot(inv1: {index: number, slot: number}, inv2: {index: number, slot: number}, quantity: number){
        const slot1 = this.Inventories[inv1.index].slots[inv1.slot]
        this.setItem(slot1.type, quantity, inv2.index, inv2.slot)
        this.adjustQuantity(inv1.index, inv1.slot, -quantity)
    }

    public takeHalf(inv1: {index: number, slot: number}, inv2: {index: number, slot: number}){
        const slot2 = this.Inventories[inv2.index].slots[inv2.slot]
        const half = Math.round(slot2.quantity)/2
        let quantity = Math.floor(half);
        if(slot2.quantity==1){
            quantity = 1;
        }

        this.setItem(slot2.type, quantity, inv1.index, inv1.slot)
        this.adjustQuantity(inv2.index, inv2.slot, -quantity)
    }

    public smartSwap(inv1: {index: number, slot: number}, inv2: {index: number, slot: number}){
        const slot1 = this.Inventories[inv1.index].slots[inv1.slot]
        const item1 = {
            type: slot1.type,
            quantity: slot1.quantity
        }
        const slot2 = this.Inventories[inv2.index].slots[inv2.slot]
        const item2 = {
            type: slot2.type,
            quantity: slot2.quantity
        }
        if(this.checkCanStack(item1, item2)){
            this.combineSlots(inv1 ,inv2, item1, item2)
        }else {
            this.swapSlots(inv1, inv2, item1, item2)
        }
    }

    private swapSlots(inv1: {index: number, slot: number}, inv2: {index: number, slot: number}, item1: {type: itemTypes|null, quantity:number}, item2: {type: itemTypes|null, quantity: number}){
        this.setItem(item1.type, item1.quantity, inv2.index, inv2.slot)
        this.setItem(item2.type, item2.quantity, inv1.index, inv1.slot)
    }

    private combineSlots(inv1: {index: number, slot: number}, inv2: {index: number, slot: number}, item1: {type: itemTypes|null, quantity:number}, item2: {type: itemTypes|null, quantity: number}){
        if(item2.type && item2.quantity < ITEM_TYPES[item2.type].maxStack){
            if(item1.quantity < ITEM_TYPES[item2.type].maxStack - item2.quantity){ //if it will be less than maxstack
                this.adjustQuantity(inv2.index, inv2.slot, item1.quantity);
                this.removeItem(inv1.index, inv1.slot);
            }else{
                const remainder = ITEM_TYPES[item2.type].maxStack - item2.quantity
                this.adjustQuantity(inv2.index, inv2.slot, remainder);
                this.adjustQuantity(inv1.index, inv1.slot, -remainder)
            }
        }else{
            this.swapSlots(inv1, inv2, item1, item2)
        }
    }

    private checkCanStack(item1: {type: itemTypes|null, quantity:number}, item2: {type: itemTypes|null, quantity: number}){
        if(item1.type === item2.type && (item1.type!=null || item2.type!=null)){
            return true
        }
        return false
    }

    //public switchItems
}