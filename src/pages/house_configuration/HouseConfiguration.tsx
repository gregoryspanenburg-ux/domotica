import {useFloors} from "@/hooks/useFloors.ts";
import {useEffect, useState} from "react";
import FloorForm from "@/components/floor/FloorForm.tsx";
import type {Floor} from "@/model/Floor.ts";
import "../../components/customerStyling/cardContainer.scss";
import FloorConfig from "@/components/floor/FloorConfig.tsx";
import {FloorNav} from "@/components/floor/FloorNav.tsx";
import { FloorPlan } from "@/components/floor/FloorPlan";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";
import {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
} from "@/components/ui/tabs"
import type {Room} from "@/model/Room.ts";
import {RoomConfig} from "@/components/room/RoomConfig.tsx";
import RoomForm from "@/components/room/RoomForm.tsx";
import {ControlConfig} from "@/components/control/ControlConfig.tsx";

interface HouseConfigurationProps {
    setTitle: (title: string) => void
}

export function HouseConfiguration({setTitle}: HouseConfigurationProps){

    const {isLoading, isError, floors} = useFloors()

    const [showCurrentFloor, setCurrentFloor] = useState("")
    const [showAddFloorForm, setShowAddFloorForm] = useState(false)

    const [showRoomForm, setShowRoomForm] = useState(false)
    const [showSelectedRoom, setSelectedRoom] = useState("")

    useEffect(() => {
        setTitle("House Configuration")
    }, [setTitle])


    const activeFloor: Floor | undefined = floors?.find(floor => floor.id === showCurrentFloor)
    const activeRoom: Room | undefined = activeFloor?.rooms.find(room => room.id === showSelectedRoom)


    if(isLoading){
        return <LoadingScreen/>
    }

    if(isError){
        return <div>Something went wrong...</div>
    }

    return(
        <div className="p-6 h-full flex flex-col">
            <FloorNav
                floors={floors}
                setCurrentFloor={setCurrentFloor}
                setShowAddFloorForm={setShowAddFloorForm}
            />

            {activeFloor && (
                <div className="flex-1 w-full flex flex-col lg:flex-row gap-6 pt-5">
                    <div className="sm-flex-0 lg:flex-[2] bg-[var(--card)] p-6 rounded-md h-[600px] lg:h-auto">
                        <FloorPlan floor={activeFloor} />
                    </div>


                    <div className="flex-1 bg-[var(--card)] p-6 rounded-md">
                        <Tabs defaultValue="floor">
                            <TabsList className="mb-2 flex flex-wrap">
                                <TabsTrigger value="floor">Floor layout</TabsTrigger>
                                <TabsTrigger value="room">Rooms</TabsTrigger>
                                <TabsTrigger value="control">Controls</TabsTrigger>
                            </TabsList>

                            <TabsContent value="floor">
                                <FloorConfig activeFloor={activeFloor} />
                            </TabsContent>
                            <TabsContent value="room">
                                <RoomConfig
                                    selectedRoom={activeRoom ? activeRoom?.id : undefined}
                                    setSelectedRoom={setSelectedRoom}
                                    setShowRoomForm={setShowRoomForm}
                                    activeFloor={activeFloor}
                                    activeRoom={activeRoom}
                                />
                            </TabsContent>
                            <TabsContent value="control">
                                <ControlConfig
                                    activeRoom={activeRoom}
                                    setSelectedRoom={setSelectedRoom}
                                    activeFloor={activeFloor}
                                />
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            )}
            {showAddFloorForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <FloorForm showForm={setShowAddFloorForm} />
                    </div>
                </div>
            )}
            {showRoomForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <RoomForm
                            setSelectedRoom={setSelectedRoom}
                            showForm={setShowRoomForm}
                            floor={activeFloor}
                            room={undefined}
                        />
                    </div>
                </div>
            )}
        </div>

    )
}