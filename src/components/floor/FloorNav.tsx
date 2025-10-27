import {PlusCircle} from "lucide-react";
import type {Floor} from "@/model/Floor.ts";

interface FloorNavProps {
    floors: Floor[] | undefined
    setCurrentFloor: (id: string) => void
    setShowAddFloorForm: (value: boolean) => void
}

export function FloorNav({floors, setCurrentFloor, setShowAddFloorForm}: FloorNavProps){
    return(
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
    )
}