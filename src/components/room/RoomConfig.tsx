import RoomForm from "@/components/room/RoomForm.tsx";
import type {Floor} from "@/model/Floor.ts";
import type {Room} from "@/model/Room.ts";
import {Button} from "@/components/ui/button.tsx";
import { RoomSelect } from "./RoomSelect";

interface RoomConfigProps {
    setSelectedRoom: (value: string) => void
    selectedRoom: string | undefined
    setShowRoomForm: (value: boolean) => void
    activeFloor: Floor
    activeRoom: Room | undefined
}

export function RoomConfig({setSelectedRoom, selectedRoom ,setShowRoomForm, activeFloor, activeRoom}: RoomConfigProps) {
    return (
        <div className="h-full flex flex-col justify-between">
            <div className="w-ful flex flex-col gap-5">
                <div className="flex w-full gap-4">
                    <RoomSelect selectedRoom={selectedRoom} setSelectedRoom={setSelectedRoom} activeFloor={activeFloor} setSelectedControl={() => {}} />
                    <Button onClick={() => setShowRoomForm(true)}>Add Room</Button>
                </div>
                <div>
                    {activeRoom &&
                        <RoomForm setSelectedRoom={setSelectedRoom} showForm={() => {
                        }} floor={activeFloor} room={activeRoom}/>
                    }
                </div>

            </div>


        </div>
    )
}