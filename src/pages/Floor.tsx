import {useFloors} from "@/hooks/useFloors.ts";
import {PlusCircle} from "lucide-react";
import {useState} from "react";
import FloorForm from "@/components/floor/FloorForm.tsx";


export function Floor(){

    const {isLoading, isError, floors} = useFloors()
    const [showCurrentFloor, setCurrentFloor] = useState("")
    const [showAddFloorForm, setShowAddFloorForm] = useState(false)

    const activeFloor = floors?.find(floor => floor.id === showCurrentFloor)


    if(isLoading){
        return <div>Loading ....</div>
    }

    if(isError){
        return <div>Something went wrong...</div>
    }

    // todo: FloorNav component uithalen!!!!!
    return(
        <div className="p-6">
            <h1 className="text-2xl font-bold">Floor Management</h1>
            <p className="text-sm text-gray-500">View and configure your building’s smart floors</p>
            <nav className="flex flex-wrap justify-center items-center gap-4 mt-8">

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
            <div>{activeFloor?.name}</div>

            {showAddFloorForm && (
                <FloorForm showForm={setShowAddFloorForm}/>
            )}
        </div>
    )
}