import { Character } from "./character";
import {GameMap} from "./map/map"
import {RenderController} from "./rendering/renderer"
import { Tile } from "./map/tiles";
import { Input } from "./utils/input";
import { Action, InteractionType } from "./interfaces";
import { AssetLoader } from "./assets/assetloader";
import { UIController } from "./rendering/uiController";
import { ITEM_TYPES, itemTypes } from "./items/itemTypes";
import { TOOL_EFFICACIES, toolEfficacies } from "./map/tileTypes";
import { uiTypes } from "./rendering/uiTypes";
import { InventoryController } from "./inventory/inventoryController";
import { CRAFTING_TYPES } from "./crafting/craftingTypes";


const FRAMES_PER_SECOND = 60;
const MS_PER_FRAM = 1000 / FRAMES_PER_SECOND;
const HORIZONTAL_BORDER_RATIO = 1/10
const VERTICAL_BORDER_RATIO = 1/10
const TILE_SIZE = 48;
const START_HEALTH = 100;
const SPRITE_SIZE = 16;
const HEALTH_SCALE = 2;
const ITEM_RENDER_SIZE = 8;
const SLOT_RENDER_SIZE = 14;
export const INV_SLOT_SIZE = 15;
const INVENTORY_SCALE = {w: 3, h: 3}
const CONST_UI: uiTypes[] = ["health", "healthBar", "hotbar", "hotbarselected", "mouseinventory"]

export class GameController {

    public readonly renderer: RenderController
    private input: Input;
    public readonly character: Character;
    public readonly map: GameMap;
    public readonly assetLoader: AssetLoader;
    public readonly UIController: UIController;
    public readonly InvController: InventoryController;

    constructor() {
        this.assetLoader = new AssetLoader();
        this.renderer = new RenderController(HORIZONTAL_BORDER_RATIO, VERTICAL_BORDER_RATIO);
        this.InvController = new InventoryController;
        this.character = new Character(5 ,5, TILE_SIZE, START_HEALTH, this.InvController);
        this.map = new GameMap(TILE_SIZE, this.InvController);
        this.input = new Input();
        this.UIController = new UIController();
    }

    public runGame() {
        this.renderer.initializeCanvas();
        this.loadImages();
        this.initUI()
        this.setUI()
        this.character.addToInventory("axe")
        setInterval(() => this.gameLoop(), MS_PER_FRAM);
    }

    private loadImages(){
        this.assetLoader.loadImage("tiles", "./src/assets/newtiles.png")
        this.assetLoader.loadImage("healthbar", "./src/assets/healthbar.png")
        this.assetLoader.loadImage("hotbar", "./src/assets/hotbar.png")
        this.assetLoader.loadImage("hotbarselected", "./src/assets/hotbarselected.png")
        this.assetLoader.loadImage("items", "./src/assets/items.png")
        this.assetLoader.loadImage("inventory", "./src/assets/inventory.png")
        this.assetLoader.loadImage("chestinventory", "./src/assets/chestinventory.png")
        this.assetLoader.loadImage("craftingtableinventory", "./src/assets/craftingtableinventory.png")
    }

    private initUI(){
        this.UIController.initUI("health", {x: 0, y: 0}, {w: HEALTH_SCALE, h: HEALTH_SCALE}, this.character.health);
        this.UIController.initUI("healthBar", {x: 0, y: 0}, {w: HEALTH_SCALE, h: HEALTH_SCALE}, null);
        const hotbarImg = this.assetLoader.getImage("hotbar");
        const canvasSize = this.renderer.getCanvasSize()
        const hotbarPos = {x: canvasSize.w/2 - hotbarImg.width/2*3, y: canvasSize.h - hotbarImg.height*3}
        this.UIController.initUI("hotbar", hotbarPos, INVENTORY_SCALE, this.character.inventory);
        this.UIController.initUI("hotbarselected", hotbarPos, INVENTORY_SCALE, this.character.inventory)
        this.UIController.initUI("playerinventory", {x: 100, y: 100}, INVENTORY_SCALE, this.character.inventory)
        this.UIController.initUI("chestinventory", {x: 100, y: 100}, INVENTORY_SCALE, null)
        this.UIController.initUI("mouseinventory", {x: 0, y: 0}, INVENTORY_SCALE, this.InvController.initInventory(1))
        this.UIController.initUI("craftinginventory", {x: 100, y: 100}, INVENTORY_SCALE, null)
    }

    private setUI(){
        CONST_UI.forEach(ui => {
            this.UIController.openUI(ui)
        })
    }


    private gameLoop() {
        // Updates
        this.handleInput();
        this.character.update();
        this.updateMouse();
        this.updateMap();
        // Draws
        this.draw();
        //Update keypresses (always last)
        this.input.update();
    }
    
    private updateMouse(){
        const mousePos = this.input.getMousePos()
        if(mousePos) this.UIController.UIs["mouseinventory"].pos = {x: mousePos.screenX - (ITEM_RENDER_SIZE*INVENTORY_SCALE.w/2), y: mousePos.screenY - (ITEM_RENDER_SIZE*INVENTORY_SCALE.h/2)}
    }

    private draw(){
        this.renderer.setCamera(this.character, this.map)
        this.renderer.clearScreen();
        this.renderer.drawBackground();
        this.drawMap();
        this.renderer.drawCharacter(this.character);
        this.renderer.drawSelectedTile(this.character,this.map.tileSize);
        this.drawUI();
    }

    private renderSlotItems(ui: uiTypes, data: number){ //add the data here
        let start = 0; let end = 0;
        const UI = this.UIController.UIs[ui];
        if(UI.slotData){
            start = UI.slotData.startIndex;
            end = UI.slotData.maxSlots
        }
        const img = this.assetLoader.getImage("items");
        const inv = this.InvController.Inventories[data]
        if(!inv) {
            console.error("Inventory not found for id:", data)
            return
        }
        const items = inv.slots.slice(start, end);
        items.forEach((slot, index) => {
            if(img.complete && slot.type){
                const item = ITEM_TYPES[slot.type]
                const pos = UI.getInventorySlotPos(index, SLOT_RENDER_SIZE, ITEM_RENDER_SIZE)
                this.renderer.drawUIImage(img, item.sprite.x, item.sprite.y, SPRITE_SIZE, SPRITE_SIZE, pos.x, pos.y, ITEM_RENDER_SIZE*UI.scale.w, ITEM_RENDER_SIZE*UI.scale.h)
                if(Math.abs(slot.quantity)>1) this.renderer.writeUIText(slot.quantity.toString(), {x: pos.x+SLOT_RENDER_SIZE, y: pos.y+SLOT_RENDER_SIZE}, 12, "slategray", "white", "left", "top")
            }
        })
    }

    private updateMap(){
        const selectedTile = this.character.selectedTile;
        //reset broken tiles
        for(const tile of this.map.brokenTiles){
            if(tile !== `${selectedTile.x},${selectedTile.y}` || !this.input.isDown("Space")){
                const [x, y] = tile.split(",").map(Number)
                this.map.resetBrokenTile({x: x, y: y})
                this.map.brokenTiles.delete(tile)
            }
        }
    }

    private openInventory(inventory: number, ui: uiTypes){
        this.character.toggleMove()
        this.UIController.toggleUI(ui)
        this.UIController.UIs[ui].setData(inventory);
    }
    
    private closeInventories(){
        this.character.canMove = true;
        this.character.inContainer = false; this.character.inInventory = false;
        const uis = this.UIController.renderUI;
        const uiData = this.UIController.UIs;

        uis.forEach((ui) => {
            if(uiData[ui].isContainer && !CONST_UI.includes(ui)){
                this.UIController.toggleUI(ui)
            }
        })
    }

    private drawMap(){
        this.map.tiles.forEach((row, y) => {
            row.forEach((tile, x) => {
                const img = this.assetLoader.getImage(tile.src)
                if(img.complete) this.renderer.drawImage(img ,tile.sprite.x, tile.sprite.y, SPRITE_SIZE, SPRITE_SIZE, x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE)
            })
        })
    }

    private drawUI(){
        const uis = this.UIController.renderUI;
        const uiData = this.UIController.UIs
        //render items in containers
        uis.forEach((ui) => {
            if(uiData[ui].isContainer){
                this.renderSlotItems(ui, uiData[ui].data)
            }
        })

        const mousePos = this.input.getMousePos();
        uis.forEach((ui) => {
            const UI = uiData[ui]
            const img = this.assetLoader.getImage(UI.src)
            if(img.complete) this.renderer.drawUI(img, UI.sprite.x, UI.sprite.y, ui, UI.posData, UI.scale, {x: mousePos?.screenX, y: mousePos?.screenY}, UI.pos.x, UI.pos.y)
        })
    }

    private handleInput(){
        //selected tile
        let tilePos = {x: this.character.selectedTile.x, y: this.character.selectedTile.y}
        let Tile = this.map.getTile(tilePos.x, tilePos.y)
        
        if(this.input.isPressed("Escape")){
            this.closeInventories();
        }

        const click = this.input.getClick();
        if(click){
            this.handleClick(click);
        }

        if((this.character.inContainer && !this.input.isPressed("KeyR")) || (this.character.inInventory && !this.input.isPressed("KeyE"))){
            return;
        }
        //moving
        const movement = this.input.getMovement();
        if(this.character.canMove && (movement.x!==0 || movement.y!==0)){
            this.handleMovement(Tile, movement)
        }

        //breaking
        if(this.input.isDown("Space")){
            this.handleBreaking(tilePos, Tile)
        }

        //hotbar input
        if(this.input.getDigit() && this.input.getDigit()<=this.character.hotbarSlots){
            this.character.updateSelectedSlot(this.input.getDigit()-1);
            const hotbarImg = this.assetLoader.getImage("hotbar");
            const hotbarUI = this.UIController.UIs["hotbar"]
            const canvasSize = this.renderer.getCanvasSize()
            const newPos = {x: canvasSize.w/2 - hotbarImg.width/2*hotbarUI.scale.w + (SPRITE_SIZE-1)*hotbarUI.scale.w*(this.character.selectedSlot), y: canvasSize.h - hotbarImg.height*hotbarUI.scale.h}
            this.UIController.updateUIPos("hotbarselected", newPos)
        }

        //inventory
        if(this.input.isPressed("KeyE")){
            this.character.inInventory? this.character.inInventory = false : this.character.inInventory = true;
            this.openInventory(this.character.inventory, "playerinventory")
        }

        if(this.input.isPressed("KeyR")){
            this.handleInteraction(Tile, "oninteract", tilePos.x, tilePos.y)
        }

        
    }

    private handleClick(click: {screenX: number, screenY: number, button: number}){
        if(this.character.inInventory || this.character.inContainer){
            this.handleClickInContainer(click)
        }
    }

    private handleClickInContainer(click: {screenX: number, screenY: number, button: number}){
        const slot: {type: string, inv: number, index: number} = this.checkMouseToSlots(click)
        if(slot.type!=="" && slot.inv!==-1 && this.UIController.UIs[slot.type].isContainer){ 
            const inv1 = {index: this.UIController.UIs["mouseinventory"].data, slot: 0}
            const inv2 = {index: slot.inv, slot: slot.index}
            if(click.button==0){//left click
                this.InvController.smartSwap(inv1, inv2)

            }else if(click.button==2){ //right click
                if(this.InvController.hasItem(inv1.index, inv1.slot)){ //mouse is holding item
                    if(this.InvController.hasItem(inv2.index, inv2.slot)){ //container slot has item
                        this.InvController.smartSwap(inv1, inv2) //fix this so if they're the same item, it'll only add one to it
                    }else{ //container slot has no item
                        this.InvController.placeItemInSlot(inv1, inv2, 1)
                    }
                }else{ //mouse isnt holding item
                    if(this.InvController.hasItem(inv2.index, inv2.slot)){ //container slot has item
                        this.InvController.takeHalf(inv1, inv2)
                    }
                }
            }
            if(slot.type==="craftinginventory"){
                    let craft = ""
                    this.InvController.Inventories[slot.inv].slots.forEach((slot) => {
                        if(slot.type==null){
                            craft += " "
                        }else{
                            craft += slot.type
                        }
                        craft += ","
                    })
                    CRAFTING_TYPES.forEach((recipe) => {
                        if(craft === recipe.recipe){
                            console.log(recipe.item)
                        }
                    })
                }
        }
    }

    private checkMouseToSlots(mousePos: {screenX: number, screenY: number} | null){
        let invSlot = {type: "", inv: -1, index: -1}
        if(mousePos){
            const clickedUI = this.checkMouseInUI(mousePos);
            if(clickedUI !== ""){
                const slots = this.UIController.UIs[clickedUI].slots;
                slots.forEach((slot) => {
                    if(mousePos.screenX > slot.x && mousePos.screenX < slot.x + slot.w && mousePos.screenY > slot.y && mousePos.screenY < slot.y + slot.h){
                        invSlot = {type: clickedUI, inv: this.UIController.UIs[clickedUI].data, index: slot.index}
                    }
                })
            }
        }
        return invSlot
    }

    private checkMouseInUI(mousePos: {screenX: number, screenY: number}){
        let type = ""
        this.renderer.virtualUICanvas.forEach((ui) => {
            if(mousePos.screenX > ui.x && mousePos.screenX < ui.x + ui.w && mousePos.screenY > ui.y && mousePos.screenY < ui.y + ui.h && this.UIController.UIs[ui.type].isContainer){
                type = (ui.type)
            }
        })
        return type
    }

    private handleBreaking(tilePos: {x:number, y:number}, tile: Tile){
        let multiplier:number = 1; 
        const tool = this.character.getHeldItem(this.character.selectedSlot)
        if (tool && this.checkTool(tile, tool)) multiplier=ITEM_TYPES[tool].effectiveSpeedMult; //assign break speed multiplier to item's efficiency
        if(!this.map.checkBreakage(tilePos)){
            this.map.setBreakage(tilePos, 1*multiplier)
        }else{
            this.map.resetBrokenTile(tilePos)
            this.handleInteraction(tile, "onbreak", tilePos.x, tilePos.y)
        }
    }

    private checkTool(tile: Tile, tool: itemTypes){
        const isEffective = 
            this.isTool(tool) && (TOOL_EFFICACIES[tool] as readonly string[]).includes(tile.type) //I don't like doing this "as readonly string[]"
        return isEffective
    }

    private isTool(value: any):value is toolEfficacies{
        return value in TOOL_EFFICACIES
    }

    private handleMovement(Tile: Tile, movement: {x:number, y:number}){
        if(!this.input.isDown("ShiftLeft")){
            if(this.checkCollision(movement.x, movement.y)){
                this.character.moveCharacter(movement.x, movement.y, this.map.tileSize)
            } else if(!this.character.isMoving()){ //collides
                this.handleInteraction(Tile, "oncollide", this.character.selectedTile.x, this.character.selectedTile.y)
            }
        }
        this.character.changeFacing(movement.x, movement.y)
    }

    public handleInteraction(tile: Tile, type: InteractionType, x:number, y:number){
        const actions = tile.interactions?.[type];

        if (!actions) return;

        for (const action of actions) {
            this.handleAction(action, x, y)
        }
    }

    private handleAction(action: Action, x:number, y:number){
        switch (action.type) {
            case "drop":
                this.character.addToInventory(action.item);
                break;
            
            case "transform":
                if(x && y) this.map.update(x, y, action.tile);
                break;
            
            case "playerdamage":
                this.character.updateHealth(action.amount);
                this.UIController.setSize("health", {w: this.character.health, h: 10})
                break;

            case "playerheal":
                this.character.updateHealth(action.amount);
                this.UIController.setSize("health", {w: this.character.health, h: 10})
                break;
            case "openinventory":
                const tile = this.map.getTile(x, y)
                if(tile.tileInventory != -1 && tile.ui)this.openInventory(tile.tileInventory, tile.ui);   
                this.character.inContainer? this.character.inContainer = false : this.character.inContainer = true;
                break;
            case "additem":
                if(this.map.getTile(x, y).tileInventory != -1) this.InvController.Inventories[this.map.getTile(x, y).tileInventory].addItem(action.item, action.amount)
        }
    }

    private checkCollision(dx:number, dy:number){
        if(this.character.isMoving()) return;

        const tiles = this.map.tiles;
        const targetTile = tiles[this.character.gridY+dy]?.[this.character.gridX+dx]

        return (targetTile && targetTile.walkable)
    }

}
