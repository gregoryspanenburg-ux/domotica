import type {Floor} from "@/model/Floor.ts";

export interface Room{
    name: string;
    floor: Floor;
    width: number;
    height: number;
    x: number;
    y: number;
    description: string;
}