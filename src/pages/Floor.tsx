import {useFloors} from "@/hooks/useFloors.ts";
import {PlusCircle} from "lucide-react";
import {useState} from "react";
import FloorForm from "@/components/floor/FloorForm.tsx";
import type {Floor} from "@/model/Floor.ts";


export function Floor(){

    const {isLoading, isError, floors} = useFloors()
    const [showCurrentFloor, setCurrentFloor] = useState("")
    const [showAddFloorForm, setShowAddFloorForm] = useState(false)

    const activeFloor: Floor | undefined = floors?.find(floor => floor.id === showCurrentFloor)
    const height = activeFloor ? (activeFloor.height / 1000) * 100 : 0;
    const width = activeFloor ?( activeFloor.width / 1000) * 100 : 0;

    if(isLoading){
        return <div>Loading ....</div>
    }

    if(isError){
        return <div>Something went wrong...</div>
    }

    // todo: FloorNav component uithalen!!!!!
    return(
        <div className="p-6 h-full">
            <nav className="flex flex-wrap justify-center items-center gap-4 my-8">

                {floors?.map((floor) => (
                    <button
                        key={floor.id}
                        onClick={() => {setCurrentFloor(floor.id)}}
                        className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border border-gray-300/30 backdrop-blur-sm
                            hover:bg-primary/10 hover:text-primary"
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
            { activeFloor &&
                <div className="h-[90%] relative pt-5">
                    <div className="absolute bg-[var(--secondary)] opacity-75 rounded-md" style={
                        {
                            width: `${width}%`,
                            height: `${height}%`,
                            left: `${activeFloor.x}px`,
                            top: `${activeFloor.y}px`,
                        }
                    }></div>
                </div>
            }



            {showAddFloorForm && (
                <FloorForm showForm={setShowAddFloorForm}/>
            )}
        </div>
    )
}