export interface Control {
    id: string;
    roomId: string;
    name: string;
    type: ControlType;
    upc: string;
    defaultValue: ControlValue;
    value: ControlValue;
    x: number;
    y: number;
    description?: string;
}


export type ControlType = "light" | "heating" | "lock" | "audio";

export type ControlValue = LightValue | HeatingValue | LockValue | AudioValue;


export interface LightValue {
    on: boolean;
    brightness: number;
}

export interface HeatingValue {
    temperature: number;
}

export interface LockValue {
    locked: boolean;
}

export interface AudioValue {
    playlist: string;
    volume: number;
}
