import {ITEM_TYPES, itemTypes} from "../items/itemTypes"

export class Inventory{
    
    public slots:Slot[]
    public maxSlots:number

    constructor(maxSlots:number){
        this.maxSlots = maxSlots
        this.slots = []

        for(let i=0; i<this.maxSlots; i++){
            this.slots.push(new Slot(i))
        }
    }

    public addItem(type: itemTypes, quantity:number){
        //finds matching items
        let indexes:number[] = [];
        this.slots.forEach((item, index) => {
            if(item.type === type && this.slots[index].quantity < ITEM_TYPES[type].maxStack) indexes.push(index); //exists and is under max
        })
        //search for existing
        for (let index of indexes){
            if(index!==-1){ //exists
                this.safeAddition(index, quantity, type)
                return;
            }
        }

        let index = this.slots.findIndex(item => item.type === null) //find next new stack
        
        if(index!==-1){ //can find empty stack
            this.slots[index].setItem(type, 0)
            this.safeAddition(index, quantity, type)
            return;
        }

        console.log("Inventory full"); return;
    }

    private safeAddition(index: number, quantity: number, type: itemTypes){
        if(this.checkRemainder(this.slots[index].quantity, quantity, ITEM_TYPES[type].maxStack)){ //if the max stack size is reached (there is a remainder)
            const remainder = this.addToMax(index, this.slots[index].quantity, quantity, ITEM_TYPES[type].maxStack)
            this.addItem(type, remainder)
        }else{ //doesn't go over max stack size
            this.slots[index].adjustQuantity(quantity)
        }
    }

    private checkRemainder(current: number, change: number, maxQuantity: number){
        if(change - (maxQuantity - current) <= 0){
            return false;
        }
        return true
    }

    private addToMax(slotIndex: number, current: number, change: number, maxQuantity: number){
        let remainder = change - (maxQuantity - current)
        this.slots[slotIndex].adjustQuantity(change-remainder)
        return remainder
    }

    public removeItem(index: number){
        this.slots[index].removeItem()
    }

    public adjustQuantity(index: number, change: number){
        this.slots[index].adjustQuantity(change);
    }

}

class Slot {
    id: number;
    type: itemTypes | null;
    quantity: number;

    constructor(id:number) {
        this.id = id;
        this.type = null;
        this.quantity = 0;
    }

    public setItem(item: itemTypes|null, quantity: number){
        this.type = item;
        this.quantity = quantity
    }

    public adjustQuantity(change: number){
        if ((this.quantity + change) <= 0){
            this.removeItem();
        }else {
            this.quantity+=change;
        }
    }

    public removeItem(){
        this.quantity = 0;
        this.type = null;
    }
}