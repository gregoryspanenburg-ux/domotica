import type {Room} from "@/model/Room.ts";
import {useControls} from "@/hooks/useControls.ts";

interface RoomPlanProps{
    room: Room;
}

export function RoomPlan({room}: RoomPlanProps){
    const {controls} = useControls()

    return (
        <div className="absolute room-plan flex items-center justify-center"
             data-room-id={room.id}
             style={{
            top: `${room.y * 10}%`,
            left: `${room.x * 10}%`,
            width: `${room.width*3}vw`,
            height: `${room.height*3}vw`,
        }}>{room.name}
            { controls?.filter(c => c.roomId === room.id ).map(c => (
                <div className="absolute" style={{
                    top: `${c.y}%`,
                    left: `${c.x}%`,
                }}>{c.name}</div>
            ))
            }
        </div>
    )
}