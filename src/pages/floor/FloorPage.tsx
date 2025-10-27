import {useFloors} from "@/hooks/useFloors.ts";
import {useState} from "react";
import FloorForm from "@/components/floor/FloorForm.tsx";
import type {Floor} from "@/model/Floor.ts";
import "../../components/customerStyling/cardContainer.scss";
import UpdateFloorForm from "@/components/floor/UpdateFloorForm.tsx";
import {FloorNav} from "@/components/floor/FloorNav.tsx";
import { FloorPlan } from "@/components/floor/FloorPlan";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";


export function FloorPage(){

    const {isLoading, isError, floors} = useFloors()
    const [showCurrentFloor, setCurrentFloor] = useState("")
    const [showAddFloorForm, setShowAddFloorForm] = useState(false)

    const activeFloor: Floor | undefined = floors?.find(floor => floor.id === showCurrentFloor)

    if(isLoading){
        return <LoadingScreen/>
    }

    if(isError){
        return <div>Something went wrong...</div>
    }

    return(
        <div className="p-6 h-full flex flex-col">
            <FloorNav floors={floors} setCurrentFloor={setCurrentFloor} setShowAddFloorForm={setShowAddFloorForm} />

            {activeFloor && (
                <div className="flex-1 w-full flex gap-6 pt-5">
                    <div className="flex-2 card-container">
                        <FloorPlan floor={activeFloor} />
                    </div>
                    <div className="flex-1 card-container">
                        <UpdateFloorForm activeFloor={activeFloor} />
                    </div>
                </div>
            )}

            {showAddFloorForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <FloorForm showForm={setShowAddFloorForm}/>
                    </div>
                </div>
            )}
        </div>
    )
}