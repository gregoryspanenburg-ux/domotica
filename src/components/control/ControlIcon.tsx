import type {ControlType} from "@/model/Control.ts";
import {Heater, Lightbulb, LockKeyhole, ShieldQuestionMark, Speaker} from "lucide-react";
import {Tooltip, TooltipContent, TooltipTrigger} from "@radix-ui/react-tooltip";

interface ControlIconProps{
    controlName: string
    controlType: ControlType
}


export function ControlIcon({controlName, controlType}: ControlIconProps){
    switch(controlType){
        case "light":
            return(
                ToolTipIcon(<Lightbulb/>, controlName)
            )
        case "heating":
            return ToolTipIcon(<Heater/>, controlName)
        case "lock":
            return ToolTipIcon(<LockKeyhole/>, controlName)
        case "audio":
            return ToolTipIcon(<Speaker/>, controlName)
        default:
            return ToolTipIcon(<ShieldQuestionMark/>, controlName)
    }
}

function ToolTipIcon(icon: React.JSX.Element, name: string){
    return(
        <div>
            <Tooltip>
                <TooltipTrigger asChild>
                    {icon}
                </TooltipTrigger>
                <TooltipContent>
                    <p>{name}</p>
                </TooltipContent>
            </Tooltip>
        </div>
    )
}