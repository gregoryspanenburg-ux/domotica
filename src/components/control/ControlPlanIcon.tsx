import type {ControlType, ControlValue} from "@/model/Control.ts";
import {Tooltip, TooltipContent, TooltipTrigger} from "@radix-ui/react-tooltip";
import {ControlIcon} from "@/components/control/ControlIcon.tsx";

interface ControlIconProps{
    className?: string;
    controlName: string
    controlType: ControlType
    controlValue?: ControlValue
}


export function ControlPlanIcon({controlName, controlType, controlValue}: ControlIconProps){
    switch(controlType){
        case "light":
            return(
                ToolTipIcon(<ControlIcon controlType={controlType} controlValue={controlValue}/>, controlName)
            )
        case "heating":
            return ToolTipIcon(<ControlIcon controlType={controlType}/>, controlName)
        case "lock":
            return ToolTipIcon(<ControlIcon controlType={controlType} controlValue={controlValue}/>, controlName)
        case "audio":
            return ToolTipIcon(<ControlIcon controlType={controlType}/>, controlName)
        default:
            return ToolTipIcon(<ControlIcon controlType={controlType}/>, controlName)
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