import type {Control} from "@/model/Control.ts";
import {ControlCardDetails} from "@/components/control/controlcard/ControlCardDetail.tsx";
import {ControlCardHeader} from "@/components/control/controlcard/ControlCardHeader.tsx";
import {ControlCardSettings} from "@/components/control/controlcard/ControlCardSettings.tsx";

interface ControlCardProps{
    control: Control
}

export function ControlCard({control} : ControlCardProps ){
    return (
        <div key={control.id} className="flex flex-col items-center bg-[var(--background)] border border-gray-200/50 rounded-xl shadow-sm p-5 hover:shadow-md hover:border-primary/30 transition-all duration-200">
            <ControlCardHeader control={control} />
            <ControlCardDetails control={control} />
            <ControlCardSettings control={control} />
        </div>
    )
}