import type {Control} from "@/model/Control.ts";

import {ControlIcon} from "@/components/control/ControlIcon.tsx";

interface ControlCardHeaderProps{
    control: Control
}

export function ControlCardHeader({control} : ControlCardHeaderProps){
    return(
        <div
            className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-3">
            <ControlIcon
                className="w-8 h-8 text-primary"
                controlType={control.type}
                controlValue={control.value}
            />
        </div>
    )
}