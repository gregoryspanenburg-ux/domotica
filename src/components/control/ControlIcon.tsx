import {Heater, Lightbulb, LightbulbOff, LockKeyhole, LockKeyholeOpen, ShieldQuestionMark, Speaker} from "lucide-react";
import type {ControlValue, LightValue, LockValue} from "@/model/Control.ts";

interface ControlIconProps{
    className?: string
    controlType: string
    controlValue?: ControlValue
}

export function ControlIcon({className, controlType, controlValue}: ControlIconProps){
    switch(controlType){
        case "light": {
            const lightValue = controlValue as LightValue
            return lightValue?.on ? (
                <Lightbulb className={className} />
            ) : (
                <LightbulbOff className={className}/>
            )
        }

        case "heating":
            return <Heater className={className}/>
        case "lock": {
            const lockValue = controlValue as LockValue
            return lockValue?.locked ? (
                <LockKeyhole className={className}/>
            ) : (
                <LockKeyholeOpen className={className}/>
            )
        }

        case "audio":
            return <Speaker className={className}/>
        default:
            return <ShieldQuestionMark className={className}/>
    }
}