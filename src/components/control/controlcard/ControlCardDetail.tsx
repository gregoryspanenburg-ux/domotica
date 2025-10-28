import type {AudioValue, HeatingValue, LightValue, LockValue} from "@/model/Control.ts";
import {KeyRound, Sun, Thermometer, Volume2} from "lucide-react";
import type {Control} from "@/model/Control.ts";


interface ControlCardDetailProps {
    control: Control
}

export function ControlCardDetails({control} : ControlCardDetailProps) {
    return(
        <div>
            <p className="font-semibold text-base text-center">{control.name}</p>
            <p className="text-sm text-gray-500 mb-2 capitalize text-center">{control.type}</p>

            {control.description && (
                <p className="text-xs text-gray-400 text-center mb-3">{control.description} </p>
            )}
            <div className="text-sm font-medium text-gray-600 mb-4 flex justify-around">
                {control.type === "light" && (
                    <span className="flex items-center"> <Sun className="mr-1"/>  {(control.value as LightValue).on ? "On" : "Off"} ·{" "} {(control.value as LightValue).brightness}% </span>
                )}
                {control.type === "heating" && (
                    <span className="flex items-center"><Thermometer className="mr-1"/> {(control.value as HeatingValue).temperature}°C</span>
                )}
                {control.type === "lock" && (
                    <span className="flex items-center"> <KeyRound className="mr-1"/> {(control.value as LockValue).locked ? "Locked" : "Unlocked"}</span>
                )}
                {control.type === "audio" && (
                    <span className="flex items-center"> <Volume2 className="mr-1"/> {(control.value as AudioValue).volume}% {(control.value as AudioValue).playlist && "· 🎵"}</span>
                )}
            </div>
        </div>
    )
}