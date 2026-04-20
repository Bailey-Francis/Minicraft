export class Input {
    private current: Record<string, boolean> = {};
    private previous: Record<string, boolean> = {};
    private movementStack: string[] = [];
    private digitStack: number[] = []
    private click: {screenX: number, screenY: number, button: number} | null = null;
    private clickStart: number | null = null;
    private currentClickTime: number | null = null
    private mouse: {screenX: number, screenY: number} | null = null;

    constructor() {
        window.addEventListener("mousedown", (e) => {
            this.click = {screenX: e.clientX, screenY: e.clientY, button: e.button};
            e.preventDefault()
            this.clickStart = Date.now();
            this.currentClickTime = this.clickStart;
        });

        window.addEventListener("mouseup", () => {
            this.click = null;
            this.clickStart = null;
            this.currentClickTime = null;
        })

        window.addEventListener('contextmenu', (event) => {
        event.preventDefault(); // Prevents the default browser context menu
});
        
        window.addEventListener("mousemove", (e) => {
            this.updateMousePos({screenX: e.clientX, screenY: e.clientY})
        });

        window.addEventListener("keydown", (e) => {
            if (e.repeat) return;

            this.current[e.code] = true;

            if(this.isMovementKey(e.code)) {
                this.movementStack = this.movementStack.filter(k => k !== e.code);

                this.movementStack.push(e.code);
            }
            if(this.isDigitKey(e.code)){
                const key = this.checkDigit(e.code)
                this.digitStack = this.digitStack.filter(k => k !== key)

                this.digitStack.push(key)
            }
        })
        window.addEventListener("keyup", (e) => {
            this.current[e.code] = false;

            if (this.isMovementKey(e.code)){
                this.movementStack = this.movementStack.filter(k => k !== e.code);
            }
            if (this.isDigitKey(e.code)){
                const key = this.checkDigit(e.code)
                this.digitStack = this.digitStack.filter(k => k !== key)
            }
        })
    }

    public getMousePos(){
        return this.mouse
    }

    public getClick(){
        if(this.clickStart === this.currentClickTime){
            return this.click
        }else{
            return null
        }
    }

    private updateMousePos(pos: {screenX: number, screenY: number}){
        this.mouse = pos;
    }

    public update() {
        this.previous = {...this.current};
        this.currentClickTime = Date.now()
        
    }
    
    private isMovementKey(code:string): boolean {
        return code === "KeyW" || code === "KeyA" || code === "KeyS" || code === "KeyD"
    }

    private isDigitKey(code:string): boolean {
        return code === "Digit1" || code === "Digit2" || code === "Digit3" || code === "Digit4" || code === "Digit5" || code === "Digit6" || code === "Digit7" || code === "Digit8" || code === "Digit9" || code === "Digit0"
    }

    //Held input
    public isDown(key: string):boolean {
        return !!this.current[key]
    }

    //Pressed input
    public isPressed(key:string):boolean {
        return !!this.current[key] && !this.previous[key]
    }

    public getMovement(): {x: number, y:number} {
        const lastKey = this.movementStack[this.movementStack.length - 1];

        switch (lastKey) {
            case "KeyW": return { x: 0, y: -1};
            case "KeyS": return { x: 0, y: 1};
            case "KeyA": return { x: -1, y: 0};
            case "KeyD": return { x: 1, y: 0}
            default: return { x:0, y: 0};
        }
    }

    private checkDigit(key: string): number {
        return +key.replace(/\D/g, "")
    }

    public getDigit(){
        return this.digitStack[this.digitStack.length - 1];

    }
}