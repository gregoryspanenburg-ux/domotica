import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import {Button} from "@/components/ui/button.tsx";
import type {Control} from "@/model/Control.ts";
import {LightValueForm} from "@/components/control/controlcard/forms/LightValueForm.tsx";
import {HeatingValueForm} from "@/components/control/controlcard/forms/HeatingValueForm.tsx";
import {LockValueForm} from "@/components/control/controlcard/forms/LockValueForm.tsx";
import {AudioValueForm} from "@/components/control/controlcard/forms/AudioValueForm.tsx";

interface ControlCardSettingsProps{
    control: Control
}

export function ControlCardSettings({control} : ControlCardSettingsProps){
    return(
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="secondary" size="sm" className="text-sm">Settings</Button>
            </PopoverTrigger>
            <PopoverContent>
                { control.type === "light" &&
                    <LightValueForm control={control}/>
                }
                {   control.type === "heating" &&
                    <HeatingValueForm control={control}/>
                }
                { control.type === "lock" &&
                    <LockValueForm control={control}/>
                }
                { control.type === "audio" &&
                    <AudioValueForm control={control}/>
                }
            </PopoverContent>
        </Popover>
    )
}