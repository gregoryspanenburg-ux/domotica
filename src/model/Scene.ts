import type {ControlType, ControlValue} from "@/model/Control.ts";

export interface Scene{
    id: string
    name: string
    controls: ControlSetting[]
    image: string
    description: string
    isActive: boolean
    isGlobal: boolean
}

interface ControlSetting{
    controlId: string
    type: ControlType
    value: ControlValue
}
