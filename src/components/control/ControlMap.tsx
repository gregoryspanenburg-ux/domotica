import {useFloors} from "@/hooks/useFloors.ts";
import {NativeSelect, NativeSelectOption} from "../ui/native-select";
import {useState} from "react";
import { ControlMapFloorPlan } from "./map/ControlMapFloorPlan";


export function ControlMap(){
    const {floors} = useFloors();
    const [showSelectedFloor, setSelectedFloor] = useState("");

    const currentFloor = floors?.find(f => f.id === showSelectedFloor)

    return(
        <div className="w-full h-[calc(100vh-10rem)] rounded-lg bg-[var(--card)] p-6">
            <div className="flex gap-6 mb-6 items-center mt-1">
                <p>Filter:</p>
                <NativeSelect onChange={(e) => setSelectedFloor(e.target.value)}>
                    <NativeSelectOption key="" value="">Select Floor</NativeSelectOption>
                    { floors?.map(floor => (
                        <NativeSelectOption key={floor.id} value={floor.id}>{floor.name}</NativeSelectOption>
                    ))
                    }
                </NativeSelect>
            </div>
            <div className="w-full h-full flex items-center justify-center">
                { showSelectedFloor !== "" &&
                    <ControlMapFloorPlan floor={currentFloor}/>
                }
                { !currentFloor &&
                    <p className="text-center self-start text-gray-500 w-full col-span-full">Want to add a control? Head over to House Configuration and click on a floor plan.</p>
                }
            </div>
        </div>
    )
}