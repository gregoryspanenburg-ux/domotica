import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select.tsx";
import type {Floor} from "@/model/Floor.ts";

interface RoomSelectProps{
    setSelectedRoom:(value:string) => void
    selectedRoom: string | undefined
    activeFloor: Floor
    setSelectedControl: (value: string) => void
}

export function RoomSelect({setSelectedRoom, setSelectedControl,selectedRoom ,activeFloor}: RoomSelectProps){
    return (
        <NativeSelect value={selectedRoom} onChange={(e) => {
            setSelectedRoom(e.target.value)
            setSelectedControl("")
        }}>
            <NativeSelectOption  value="">Select Room</NativeSelectOption>
            {
                activeFloor?.rooms.map(room => (
                    <NativeSelectOption key={room.id} value={room.id}>{room.name}</NativeSelectOption>
                ))
            }
        </NativeSelect>
    )
}