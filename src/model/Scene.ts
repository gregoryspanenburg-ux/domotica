import type {Control} from "@/model/Control.ts";

export interface Scene{
    name: string,
    controls: Control[],
    image: string, // todo: iets van URL type??
    description: string

}