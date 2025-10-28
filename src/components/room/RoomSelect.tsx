import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select.tsx";
import type {Floor} from "@/model/Floor.ts";

interface RoomSelectProps{
    setSelectedRoom:(value:string) => void
    activeFloor: Floor
}

export function RoomSelect({setSelectedRoom, activeFloor}: RoomSelectProps){
    return (
        <NativeSelect onChange={(e) => setSelectedRoom(e.target.value)}>
            <NativeSelectOption value="">Select Room</NativeSelectOption>
            {
                activeFloor?.rooms.map(room => (
                    <NativeSelectOption key={room.id} value={room.id}>{room.name}</NativeSelectOption>
                ))
            }
        </NativeSelect>
    )
}