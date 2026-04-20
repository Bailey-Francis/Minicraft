export class AssetLoader {
    private images:Record<string, HTMLImageElement> = {}

    public loadImage(key:string, src:string) {
        const img = new Image();
        img.src = src;
        this.images[key] = img
    }

    public getImage(key:string):HTMLImageElement{
        return this.images[key]
    }
}