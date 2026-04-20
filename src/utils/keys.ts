export class Keys {
    private keysActive: Set<string> = new Set();
    private keysPressed: Set<string> = new Set();
    private click: { screenX: number; screenY: number } | undefined = undefined;
    private clickStartTime: number | undefined = undefined;
    private keyStack: string[] = []

    constructor() {
        window.addEventListener("keydown", this.handleKeyDown);
        window.addEventListener("keyup", this.handleKeyUp);
        window.addEventListener("mousedown", this.handleOnMouseDown);
        window.addEventListener("mouseup", this.handleOnMouseUp);
        window.addEventListener("mousemove", this.handleOnMouseMove);
    }

    private handleKeyDown = (event: KeyboardEvent) => {
        const key = event.key.toLowerCase();
        if(this.keysPressed.has(key)) return;
        this.keysActive.add(key);
        this.keysPressed.add(key)

        if(event.repeat) return;
        
        this.keyStack = this.keyStack.filter(k => k!==event.key.toLowerCase());
        this.keyStack.push(event.key.toLowerCase());
    };

    private handleKeyUp = (event: KeyboardEvent) => {
        const key = event.key.toLowerCase();
        this.keysActive.delete(key);
        this.keysPressed.delete(key)

        this.keyStack = this.keyStack.filter(k => k!==event.key.toLowerCase());
    };

    private handleOnMouseDown = (event: MouseEvent) => {
        this.click = { screenX: event.clientX, screenY: event.clientY };
        this.clickStartTime = Date.now();
    };
    private handleOnMouseUp = () => {
        this.click = undefined;
        this.clickStartTime = undefined;
    };

    private handleOnMouseMove = (event: MouseEvent) => {
        if (this.click) {
            this.click.screenX = event.clientX;
            this.click.screenY = event.clientY;
        }
    };

    public check(key: string): boolean {
        key = key.toLowerCase();
        return this.keysActive.has(key);
    }

    public getLastPress(){
        return this.keyStack[this.keyStack.length-1]
    }

    public popLastPress(){
        this.keyStack.pop()
    }

    public getClick():
        | { screenX: number; screenY: number; time: number }
        | undefined {
        if (!this.click) return undefined;
        return {
            ...this.click,
            time: Date.now() - (this.clickStartTime || Date.now()),
        };
    }
}
