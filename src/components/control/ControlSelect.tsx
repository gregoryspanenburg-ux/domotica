import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select.tsx";
import type {Control} from "@/model/Control.ts";

interface ControlSelectProps {
    controls: Control[] ;
    setSelectedControl: (value: string) => void;
}

export function ControlSelect({controls, setSelectedControl}: ControlSelectProps) {

    return(
        <div>
            { (controls?.length > 0) &&

                <NativeSelect onChange={(e) => setSelectedControl(e.target.value)}>
                    <NativeSelectOption value="">Select a Control</NativeSelectOption>
                    {
                        controls?.map(c => (
                            <NativeSelectOption key={c.id} value={c.id}>{c.name}</NativeSelectOption>
                        ))
                    }
                </NativeSelect>
            }
            { !(controls?.length > 0) &&
                <p className="text-sm text-gray-500">Click inside a room to add a control at that location.</p>
            }
        </div>

    )
}