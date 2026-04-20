import {ITEM_TYPES, itemTypes} from "./itemTypes"

export class Item{
    
    name: string
    //color: string
    maxStack: number
    efficacyMult: number

    constructor(type: itemTypes){
        const config = ITEM_TYPES[type]

        this.name = config.name
        //this.color = config.color
        this.maxStack = config.maxStack
        this.efficacyMult = config.effectiveSpeedMult
    }


}