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

    const {controls} = useControlsOfRoom(activeRoom ? activeRoom?.id : "");

    return(
        <div>
            <div className="flex gap-5">
                <RoomSelect selectedRoom={activeRoom?.id} setSelectedRoom={setSelectedRoom} activeFloor={activeFloor} setSelectedControl={setSelectedControl}/>
                { activeRoom &&
                    <ControlSelect controls={controls ? controls : new Array<Control>()} setSelectedControl={setSelectedControl}/>
                }
            </div>

            { activeRoom && showSelectedControl &&
                <ControlForm closeForm={() => {}} control={controls?.find(c => c.id === showSelectedControl)} position_x={0} position_y={0} roomId={activeRoom.id} closeConfig={() => setSelectedControl("")}/>
            }
        </div>
    )
}