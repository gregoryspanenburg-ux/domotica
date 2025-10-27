import "../../components/customerStyling/cardContainer.scss"
import {useFloors} from "@/hooks/useFloors.ts";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";
import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select.tsx";
import {useState} from "react";
import {FloorPlan} from "@/components/floor/FloorPlan.tsx";
import {Button} from "@/components/ui/button.tsx";
import RoomForm from "@/components/room/RoomForm.tsx";
import type {Floor} from "@/model/Floor.ts";
import type {Room} from "@/model/Room.ts";


export function RoomPage() {
    const {isLoading, isError, floors} = useFloors()
    const [showSelectedFloor, setShowSelectedFloor] = useState("")
    const [showSelectedRoom, setSelectedRoom] = useState("")

    const [showRoomForm, setShowRoomForm] = useState(false)

    const activeFloor: Floor | undefined = floors?.find(floor => floor.id === showSelectedFloor)
    const activeRoom: Room | undefined = floors?.find(floor => floor.id === showSelectedFloor)?.rooms.find(room => room.id === showSelectedRoom)


    if (isLoading) {
        return <LoadingScreen/>
    }

    if (isError) {
        return <div>Something went wrong...</div>
    }


    return (
        <div className="h-full w-full flex gap-6 p-6">
            <div className="flex-2 card-container">
                <FloorPlan floor={floors?.find(f => f.id === showSelectedFloor)} />
            </div>
            <div className="flex-1 card-container ">
                <div className="h-full flex flex-col justify-between">
                    <div className="w-ful flex flex-col gap-9">
                        <div className="flex w-full gap-4">
                            <NativeSelect onChange={(e) => {
                                setShowSelectedFloor(e.target.value)
                                setSelectedRoom(e.target.value)
                            }}>
                                <NativeSelectOption value="">Select floor</NativeSelectOption>
                                {floors?.map(floor => (
                                    <NativeSelectOption key={floor.id} value={floor.id}>{floor.name}</NativeSelectOption>
                                ))
                                }
                            </NativeSelect>
                            { showSelectedFloor &&
                                <NativeSelect onChange={(e) => setSelectedRoom(e.target.value)}>
                                    <NativeSelectOption value="">Select Room</NativeSelectOption>
                                    {
                                        floors?.find(floor => floor.id === showSelectedFloor)?.rooms.map(room => (
                                            <NativeSelectOption key={room.id} value={room.id}>{room.name}</NativeSelectOption>
                                        ))
                                    }
                                </NativeSelect>
                            }
                        </div>
                        <div>
                            { activeRoom &&
                                <RoomForm showForm={() => {}} floor={activeFloor}  room={activeRoom} />
                            }
                        </div>

                    </div>


                    { showSelectedFloor &&
                        <Button onClick={() => setShowRoomForm(true)}>Add another room</Button>
                    }
                </div>
            </div>



            { showRoomForm &&
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <RoomForm showForm={setShowRoomForm} floor={activeFloor} room={undefined} />
                    </div>
                </div>
            }
        </div>
    )
}