import {Character} from "../character"
import { posData } from "../interfaces";
import {GameMap} from "../map/map"
import { uiTypes } from "./uiTypes";

export class RenderController {

    // Canvas
    private canvas: HTMLCanvasElement;
    public readonly ctx: CanvasRenderingContext2D;

    private backgroundCanvas: HTMLCanvasElement
    public readonly bctx: CanvasRenderingContext2D;

    private HORIZONTAL_BORDER_RATIO: number;
    private VERTICAL_BORDER_RATIO: number;

    private cameraX = 0;
    private cameraY = 0;

    public virtualUICanvas: {type: uiTypes, x: number, y: number, w: number, h: number}[] = []


    constructor(horborder: number, vertborder: number){
        this.canvas = document.getElementById("foreground") as HTMLCanvasElement;
        this.ctx = this.canvas.getContext("2d") as CanvasRenderingContext2D;
        this.HORIZONTAL_BORDER_RATIO = horborder;
        this.VERTICAL_BORDER_RATIO = vertborder;

        //background
        this.backgroundCanvas = document.getElementById("background") as HTMLCanvasElement;
        this.bctx = this.backgroundCanvas.getContext("2d") as CanvasRenderingContext2D
        this.backgroundCanvas.style.backgroundColor = "gray"
    }

    public initializeCanvas() {
        //background
        if(this.backgroundCanvas){
            this.backgroundCanvas.width = window.innerWidth;
            this.backgroundCanvas.height = window.innerHeight
        }

        if (this.canvas) {
            this.setCanvasSizeByRatio(this.HORIZONTAL_BORDER_RATIO, this.VERTICAL_BORDER_RATIO) 
            this.ctx.imageSmoothingEnabled = false;
            this.canvas.style.position = 'relative'
            this.centerCanvas()
        }
        window.addEventListener("resize", () => {
            if (this.backgroundCanvas) {
                this.backgroundCanvas.width = window.innerWidth;
                this.backgroundCanvas.height = window.innerHeight;
            }
            if (this.canvas){
                this.setCanvasSizeByRatio(this.HORIZONTAL_BORDER_RATIO, this.VERTICAL_BORDER_RATIO)
                this.ctx.imageSmoothingEnabled = false;
                this.centerCanvas()
                
            }
        });
    }

    public setCanvasSizeByRatio(horborder: number, vertborder: number){
        const width = window.innerWidth - (window.innerWidth*horborder*2)
        const height = window.innerHeight - (window.innerHeight*vertborder*2)
        this.canvas.width = width;
        this.canvas.height = height
    }

    public centerCanvas(){
        const center = this.centerOnScreen(this.canvas.width, this.canvas.height)
        this.canvas.style.left = `${center.x}px`
        this.canvas.style.top = `${center.y}px`
    }

    public getCanvasPos(){
        return {x: this.canvas.getBoundingClientRect().x, y: this.canvas.getBoundingClientRect().y}
    }

    public getMiddleOfScreen(){
        const middle: {x: number, y: number} = {x: window.innerWidth/2, y: window.innerHeight/2}
        return middle
    }

    public getMiddleOfCanvas(){
        const middle: {x: number, y: number} = {x: this.canvas.width/2, y: this.canvas.height/2}
        return middle
    }

    public centerOnScreen(width: number, height: number){
        const absMiddle = this.getMiddleOfScreen()
        const startX = absMiddle.x - width/2
        const startY = absMiddle.y - height/2
        return {x: startX, y: startY}
    }

    public centerOnCanvas(width: number, height: number){
        const absMiddle = this.getMiddleOfCanvas();
        const startX = absMiddle.x - width/2
        const startY = absMiddle.y - height/2
        return {x: startX, y: startY}
    }

    public clearScreen() {
        this.virtualUICanvas = []
        if (this.ctx) {
            this.ctx.fillStyle = "white";
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    public getCanvasSize(){
        return {w: this.canvas.width, h: this.canvas.height}
    }

    public setCamera(character: Character, map: GameMap) {
        const mapWidth = map.tiles[0].length * map.tileSize
        const mapHeight = map.tiles.length * map.tileSize;

        const canvasSize = this.getCanvasSize()
        const screenWidth = canvasSize.w;
        const screenHeight = canvasSize.h;

        //Make dead zone
        //character position on screen
        const screenX = character.pixelX - this.cameraX;
        const screenY = character.pixelY - this.cameraY;

        const deadZoneScreenPercentage = 1/5
        const deadZoneWidth = screenWidth - (screenWidth*deadZoneScreenPercentage)*2;
        const deadZoneHeight = screenHeight - (screenHeight*deadZoneScreenPercentage)*2;
        //boundaries of dead zone
        const left = (screenWidth - deadZoneWidth) / 2
        const right = left + deadZoneWidth;
        const top = (screenHeight - deadZoneHeight) / 2
        const bottom = top + deadZoneHeight;
        //if character leaves deadzone, adjust camera
        if (screenX < left) this.cameraX = character.pixelX - left
        if (screenX > right) this.cameraX = character.pixelX - right
        if (screenY < top) this.cameraY = character.pixelY - top
        if (screenY > bottom) this.cameraY = character.pixelY - bottom
        //Keep the camera within bounds (camera cant be smaller than 0,0, cant be bigger than edge of map-screen size)
        this.cameraX = Math.max(0, Math.min(this.cameraX, mapWidth - screenWidth))
        this.cameraY = Math.max(0, Math.min(this.cameraY, mapHeight - screenHeight))
    }

    public drawBackground(){
        this.bctx.fillStyle = "gray"
        this.bctx.fillRect(0, 0, this.backgroundCanvas.width, this.backgroundCanvas.height)
    }

    public drawCharacter(character: Character){
        this.draw(character.pixelX, character.pixelY, character.size, character.size, character.color)
        //this.drawInventory(character.inventory)
        //this.drawHealthBar(character)
    }

    public drawSelectedTile(character:Character, tileSize:number){
        this.stroke(character.selectedTile.x*tileSize, character.selectedTile.y*tileSize, tileSize, tileSize, "gray", 2)
    }

    public stroke(x:number, y:number, w:number, h:number, color:string, lineWidth:number){
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineWidth;
        this.ctx.strokeRect(x - this.cameraX, y-this.cameraY, w, h) 
    }

    public strokeUI(x:number, y:number, w:number, h:number, color:string, lineWidth: number){
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineWidth;
        this.ctx.strokeRect(x, y, w, h)
    }

    public draw(x:number, y:number, w:number, h:number, color:string) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x - this.cameraX, y - this.cameraY, w, h)
    }

    public drawImage(img: HTMLImageElement, spriteX:number, spriteY:number, spriteW: number, spriteH:number, x: number, y:number, w:number, h:number){
        const drawX = Math.floor(x - this.cameraX)
        const drawY = Math.floor(y - this.cameraY)
        this.ctx.drawImage(img, spriteX*spriteW, spriteY*spriteH, spriteW, spriteH, drawX, drawY, w, h)
    }

    public drawUI(img: HTMLImageElement, spriteX:number, spriteY:number, type: uiTypes, posData: posData, scale: {w: number, h: number}, mousePos: {x: number|undefined, y: number|undefined}, x: number, y: number){
        let pos: {x: number, y: number} = this.setUIPosition(posData, scale, mousePos);
        if(pos.x == -0 && x && y) pos = {x: x, y: y}
        this.virtualUICanvas.push({type: type, x: pos.x, y: pos.y, w: posData.size.w*scale.w, h: posData.size.h*scale.h})
        this.drawUIImage(img, spriteX, spriteY, posData.size.w, posData.size.h, pos.x, pos.y, posData.size.w*scale.w, posData.size.h*scale.h)
    }

    public setUIPosition(posData: posData, scale: {w: number, h: number}, mousePos: {x: number|undefined, y: number|undefined}){
        switch(posData.type){
            case 'fixed':
                return posData.pos;
            
            case 'middle':
                return this.centerOnCanvas(posData.size.w*scale.w, posData.size.h*scale.h);

            case 'relative':
                return {x: -0, y: -0};

            case 'middleBottom':
                const x = this.centerOnCanvas(posData.size.w*scale.w, posData.size.h*scale.h).x;
                const y = this.alignToBottomOfCanvas(posData.size.h*scale.h)
                return {x: x, y: y};

            case 'fixedToMouse':
                if(mousePos.x && mousePos.y){
                    const canvasPos = this.getCanvasPos()
                    return {x: mousePos.x - canvasPos.x, y: mousePos.y - canvasPos.y}
                }else{
                    return {x: -0, y: -0}
                }

            case 'fixedToHobarSlot':
                return {x: 0, y: 0}
        }
    }

    public alignToBottomOfCanvas(height: number){
        return this.canvas.height - height
    }

    public drawUIImage(img: HTMLImageElement, spriteX:number, spriteY:number, spriteW: number, spriteH:number, x: number, y:number, w: number, h: number) {
        this.ctx.drawImage(img, spriteX*spriteW, spriteY*spriteH, spriteW, spriteH, x, y, w, h)
    }

    public writeUIText(txt: string, pos: {x: number, y: number}, size: number, fillcolor: string, strokecolor: string, align: "left"|"right"|"center"|"start"|"end", baseline: "top"|"middle"|"bottom"){
        document.fonts.ready.then(() => {
            this.ctx.font = size.toString() + 'px "Press Start 2p"';
            this.ctx.fillStyle = fillcolor;
            this.ctx.strokeStyle = strokecolor;
            this.ctx.textAlign = align;
            this.ctx.textBaseline = baseline;
            this.ctx.strokeText(txt, pos.x, pos.y)
            this.ctx.fillText(txt, pos.x, pos.y)
        })

    }
}