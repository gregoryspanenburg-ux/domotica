import type {Room} from "@/model/Room.ts";

export interface Floor {
    id: string
    name: string
    width: number
    height: number
    x: number
    y: number
    description: string | null
    rooms: Room[]
}