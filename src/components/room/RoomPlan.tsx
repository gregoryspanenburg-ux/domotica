import type {Room} from "@/model/Room.ts";
import {useControls} from "@/hooks/useControls.ts";
import {ControlIcon} from "@/components/control/ControlIcon.tsx";
import {SCALE} from "@/model/metrics.ts";

interface RoomPlanProps{
    room: Room;
}

export function RoomPlan({room}: RoomPlanProps){
    const {controls} = useControls()


    return (
        <div className="absolute room-plan flex items-center justify-center"
             data-room-id={room.id}
             style={{
                 top: `${room.y * SCALE}px`,
                 left: `${room.x * SCALE}px`,
                 width: `${room.width * SCALE}px`,
                 height: `${room.height * SCALE}px`,
        }}>{room.name}
            { controls?.filter(c => c.roomId === room.id ).map(c => (
                <div className="absolute" style={{
                    top: `${c.y}%`,
                    left: `${c.x}%`,
                }}><ControlIcon controlName={c.name} controlType={c.type}/></div>
            ))
            }
        </div>
    )
}