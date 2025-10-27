import {useFloors} from "@/hooks/useFloors.ts";
import {PlusCircle} from "lucide-react";
import {useState} from "react";
import FloorForm from "@/components/floor/FloorForm.tsx";
import type {Floor} from "@/model/Floor.ts";
import "./floor.scss"
import UpdateFloorForm from "@/components/floor/UpdateFloorForm.tsx";


export function Floor(){

    const {isLoading, isError, floors} = useFloors()
    const [showCurrentFloor, setCurrentFloor] = useState("")
    const [showAddFloorForm, setShowAddFloorForm] = useState(false)

    const activeFloor: Floor | undefined = floors?.find(floor => floor.id === showCurrentFloor)

    if(isLoading){
        return <div>Loading ....</div>
    }

    if(isError){
        return <div>Something went wrong...</div>
    }

    // todo: FloorNav component uithalen!!!!!
    return(
        <div className="p-6 h-full flex flex-col">
            <nav className="flex flex-wrap justify-center items-center gap-4 my-8">
                {floors?.map((floor) => (
                    <button
                        key={floor.id}
                        onClick={() => setCurrentFloor(floor.id)}
                        className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border border-gray-300/30 backdrop-blur-sm hover:bg-primary/10 hover:text-primary"
                    >
                        {floor.name}
                    </button>
                ))}

                <button
                    onClick={() => setShowAddFloorForm(true)}
                    className="flex items-center gap-2 px-4 py-2 border border-dashed rounded-full text-sm text-gray-500 hover:text-primary hover:border-primary transition-all duration-300"
                >
                    <PlusCircle className="w-4 h-4" />
                    Add Floor
                </button>
            </nav>

            {activeFloor && (
                <div className="flex-1 w-full flex gap-6 pt-5">
                    <div className="flex-2 floor-plan-container">
                        <div className="w-full h-full relative">
                            <div className="absolute floor-plan" style={{
                                top: `${activeFloor.y * 10}%`,
                                left: `${activeFloor.x * 10}%`,
                                right: `${((10 - activeFloor.width) * 10)}%`,
                                bottom: `${((10 - activeFloor.height) * 10)}%`,
                            }}></div>
                        </div>
                    </div>
                    <div className="flex-1 floor-details">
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