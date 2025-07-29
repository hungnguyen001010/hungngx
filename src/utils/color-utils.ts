export function rgbaToHex(rgba: string): string {
    const regex = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([0-9.]+))?\)/;

    const match = rgba.match(regex);
    if (!match) {
        throw new Error("Invalid RGBA format");
    }

    const r = parseInt(match[1]);
    const g = parseInt(match[2]);
    const b = parseInt(match[3]);
    const a = match[4] !== undefined ? parseFloat(match[4]) : 1;

    const toHex = (n: number) => n.toString(16).padStart(2, "0");

    return ("#" + toHex(r) + toHex(g) + toHex(b) + toHex(Math.round(a * 255))).toUpperCase();
}
