import {GameObject} from "./interfaces";
import {Inventory} from "./inventory/inventory";
import { InventoryController } from "./inventory/inventoryController";
import { itemTypes } from "./items/itemTypes";

export class Character implements GameObject{

    public inventory: number;
    public hotbarSlots: number = 6;
    public selectedSlot: number = 0;

    public gridX: number;
    public gridY: number;

    public pixelX: number;
    public pixelY: number;

    private targetX: number;
    private targetY: number;

    public size = 30;
    private speed = 3; //movement speed

    public maxHealth: number;
    public health: number;
    public damageCounter: number;
    public maxDamageCounter: number

    public facing: {x:number, y:number}
    public selectedTile: {x:number, y:number}

    public color = "red"
    
    public canMove = true;
    public inContainer = false;
    public inInventory = false;

    invController: InventoryController;

    constructor(x:number, y:number, tileSize: number, health: number, invController: InventoryController){
        this.invController = invController
        this.inventory = this.invController.initInventory(24)

        this.gridX = x,
        this.gridY = y;

        this.pixelX = x*tileSize + (tileSize-this.size)/2 //middle of tile;
        this.pixelY = y*tileSize + (tileSize-this.size)/2;

        this.targetX = this.pixelX;
        this.targetY = this.pixelY;

        this.maxHealth = health;
        this.health = this.maxHealth;
        this.damageCounter = 0;
        this.maxDamageCounter = 30

        this.facing = {x: 0, y:-1}
        this.selectedTile = this.updateSelectedTile(this.gridX, this.gridY)

    }

    public toggleMove(){
        this.canMove ? this.stopMove() : this.startMove();
    }

    public stopMove(){
        this.canMove = false;
    }

    public startMove(){
        this.canMove = true;
    }

    public getHeldItem(slot: number){
        return this.invController.Inventories[this.inventory].slots[slot].type
    }

    public update(){
        this.moveTowardsTarget();
        if(this.damageCounter) this.updateDamageCounter()
    }

    public updateHealth(change: number){
        if(Math.sign(change) == -1){
            if(!this.damageCounter){
                 this.removeHealth(change)
            }
        } else{
            this.addHealth(change)
        }
    }

    private updateDamageCounter(){
        (this.damageCounter < this.maxDamageCounter)
        ?this.damageCounter+=1
        :this.damageCounter = 0;
    }

    private addHealth(change:number){
        this.health = Math.min(this.health+change, this.maxHealth);
    }

    private removeHealth(change: number){
        this.health = Math.max(0, this.health+change);
        this.damageCounter+=1;
    }

    public updateSelectedTile(x:number, y:number){
        const tileCoords = {x: x+this.facing.x, y: y+this.facing.y}
        return tileCoords;
    }

    public addToInventory(item: itemTypes){
        this.invController.Inventories[this.inventory].addItem(item, 1);
    }

    public moveCharacter(dx:number, dy:number, tileSize: number){
        this.gridX += dx;
        this.gridY += dy;

        this.targetX = this.gridX*tileSize + (tileSize-this.size)/2 //middle of tile;
        this.targetY = this.gridY*tileSize + (tileSize-this.size)/2 ;

    }

    public changeFacing(dx: number, dy: number){
        this.facing = {x: dx, y: dy}
        
        this.selectedTile = this.updateSelectedTile(this.gridX, this.gridY)
    }

    private moveTowardsTarget(){
        const dx = this.targetX - this.pixelX;
        const dy = this.targetY - this.pixelY;

        if (Math.abs(dx) < this.speed) this.pixelX = this.targetX;
        else this.pixelX += Math.sign(dx) * this.speed;

        if (Math.abs(dy) < this.speed) this.pixelY = this.targetY;
        else this.pixelY += Math.sign(dy) * this.speed;
        
    }

    public isMoving(){
        return this.pixelX !== this.targetX || this.pixelY !== this.targetY;
    }

    public updateSelectedSlot(index: number){
        this.selectedSlot = index;
    }

}