import { useControls } from "@/hooks/useControls.ts"
import { ControlPlanIcon } from "@/components/control/ControlPlanIcon.tsx"
import type { Room } from "@/model/Room.ts"
import { SCALE } from "@/model/metrics.ts"
import type { Control } from "@/model/Control.ts"
import {Tooltip, TooltipContent, TooltipTrigger} from "@/components/ui/tooltip.tsx";

interface RoomPlanProps {
    room: Room
    onControlClick: (control: Control) => void
}

export function RoomPlan({ room, onControlClick }: RoomPlanProps) {
    const { controls } = useControls()

    return (
        <div
            className="absolute room-plan flex items-center justify-center"
            data-room-id={room.id}
            style={{
                top: `${room.y * SCALE}px`,
                left: `${room.x * SCALE}px`,
                width: `${room.width * SCALE}px`,
                height: `${room.height * SCALE}px`,
            }}
        >
            {room.name}
            {controls
                ?.filter((c) => c.roomId === room.id)
                .map((c) => (
                    <Tooltip key={c.id}>
                        <TooltipTrigger asChild>
                            <div
                                key={c.id}
                                className="absolute control cursor-pointer"
                                style={{
                                    top: `${c.y}%`,
                                    left: `${c.x}%`,
                                }}
                                onClick={() => onControlClick(c)}
                            >

                                <ControlPlanIcon
                                    controlName={c.name}
                                    controlType={c.type}
                                    controlValue={c.value}
                                />
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{c.name}</p>
                        </TooltipContent>
                    </Tooltip>

                ))}
        </div>
    )
}
