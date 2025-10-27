import type {Floor} from "@/model/Floor.ts";
import "./floorPlan.scss"
import type {Room} from "@/model/Room.ts";

interface FloorPlanProps{
    floor: Floor | undefined;
}

export function FloorPlan({floor}: FloorPlanProps){
    return(
        <div className="w-full h-full relative">
            { floor &&
                <div className="absolute floor-plan" style={{
                    top: `${floor.y * 10}%`,
                    left: `${floor.x * 10}%`,
                    width: `${floor.width*3}vw`,
                    height: `${floor.height*3}vw`,
                }}>
                    {
                        floor.rooms.map((room: Room) => (
                            <div className="absolute room-plan flex items-center justify-center" style={{
                                top: `${room.y * 10}%`,
                                left: `${room.x * 10}%`,
                                width: `${room.width*3}vw`,
                                height: `${room.height*3}vw`,
                            }}>{room.name}</div>
                        ))
                    }

                </div>
            }
        </div>
    )
}