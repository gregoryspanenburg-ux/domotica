import {ControlCard} from "@/components/control/controlcard/ControlCard.tsx";
import {ScrollArea} from "@/components/ui/scroll-area"
import type {Control} from "@/model/Control.ts";
import {useState} from "react";
import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select.tsx";
import {useFloors} from "@/hooks/useFloors.ts";

interface ControlDashboardProps {
    controls: Control[]
}

export function ControlDashboard({controls}: ControlDashboardProps) {
    const {floors} = useFloors()

    const [showSelectedRoom, setSelectedRoom] = useState("")

    const controlsToDisplay = showSelectedRoom !== "" ? controls.filter(control => control.roomId === showSelectedRoom) : controls;


    return (
        <div className="w-full h-[calc(100vh-10rem)]">
            <ScrollArea className="h-full w-full rounded-lg bg-[var(--card)] p-6">
                <div className="flex gap-6 mb-6 items-center mt-1">
                    <p>Filter:</p>
                    <NativeSelect onChange={(e) => {
                        setSelectedRoom(e.target.value)
                    }}>
                        <NativeSelectOption key="" value="">Select a room</NativeSelectOption>
                        {floors?.map(floor => (
                            floor.rooms.map(room => (
                                <NativeSelectOption key={room.id} value={room.id}>{room.name}</NativeSelectOption>
                            ))
                        ))
                        }
                    </NativeSelect>


                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {controlsToDisplay?.length === 0 ? (
                        <p className="text-center text-gray-500 w-full col-span-full">Want to add a control? Head over to House Configuration and click on a floor plan.</p>
                    ) : (
                        controlsToDisplay?.map((control) => (
                                <ControlCard key={control.id} control={control}/>
                            )
                        )
                    )}
                </div>
            </ScrollArea>
        </div>
    )
}