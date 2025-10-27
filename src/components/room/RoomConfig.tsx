import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select.tsx";
import RoomForm from "@/components/room/RoomForm.tsx";
import type {Floor} from "@/model/Floor.ts";
import type {Room} from "@/model/Room.ts";
import {Button} from "@/components/ui/button.tsx";

interface RoomConfigProps {
    setSelectedRoom: (value: string) => void
    setShowRoomForm: (value: boolean) => void
    activeFloor: Floor
    activeRoom: Room | undefined
}

export function RoomConfig({setSelectedRoom, setShowRoomForm, activeFloor, activeRoom}: RoomConfigProps) {
    return (
        <div className="h-full flex flex-col justify-between">
            <div className="w-ful flex flex-col gap-5">
                <div className="flex w-full gap-4">
                    <NativeSelect onChange={(e) => setSelectedRoom(e.target.value)}>
                        <NativeSelectOption value="">Select Room</NativeSelectOption>
                        {
                            activeFloor?.rooms.map(room => (
                                <NativeSelectOption key={room.id} value={room.id}>{room.name}</NativeSelectOption>
                            ))
                        }
                    </NativeSelect>
                    <Button onClick={() => setShowRoomForm(true)}>Add Room</Button>
                </div>
                <div>
                    {activeRoom &&
                        <RoomForm showForm={() => {
                        }} floor={activeFloor} room={activeRoom}/>
                    }
                </div>

            </div>


        </div>
    )
}