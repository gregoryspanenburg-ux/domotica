import { RoomSelect } from "../room/RoomSelect";
import type {Floor} from "@/model/Floor.ts";
import type {Room} from "@/model/Room.ts";
import {useState} from "react";
import {useControlsOfRoom} from "@/hooks/useControls.ts";
import {ControlSelect} from "@/components/control/ControlSelect.tsx";
import type {Control} from "@/model/Control.ts";
import ControlForm from "@/components/control/ControlForm.tsx";

interface ControlConfigProps{
    setSelectedRoom:(value:string) => void
    activeFloor: Floor
    activeRoom: Room | undefined
}

export function ControlConfig({setSelectedRoom, activeFloor, activeRoom}: ControlConfigProps){

    const [showSelectedControl, setSelectedControl] = useState("");

    const {controlsOfRoom} = useControlsOfRoom(activeRoom ? activeRoom?.id : "");

    return(
        <div>
            <div className="flex gap-5 items-center">
                <RoomSelect selectedRoom={activeRoom?.id} setSelectedRoom={setSelectedRoom} activeFloor={activeFloor} setSelectedControl={setSelectedControl}/>
                { activeRoom &&
                    <ControlSelect controls={controlsOfRoom ? controlsOfRoom : new Array<Control>()} setSelectedControl={setSelectedControl}/>
                }
                { !activeRoom &&
                    <p className="text-xs text-gray-500">To add a room, go to the Rooms tab.</p>
                }
            </div>

            { activeRoom && showSelectedControl &&
                <ControlForm closeForm={() => {}} control={controlsOfRoom?.find(c => c.id === showSelectedControl)} position_x={0} position_y={0} roomId={activeRoom.id} closeConfig={() => setSelectedControl("")}/>
            }
        </div>
    )
}