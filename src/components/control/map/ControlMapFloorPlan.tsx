import { useState } from "react"
import { SCALE } from "@/model/metrics.ts"
import type { Floor } from "@/model/Floor.ts"
import type { Room } from "@/model/Room.ts"
import { RoomPlan } from "@/components/room/RoomPlan.tsx"
import type { Control } from "@/model/Control.ts"
import {LightValueForm} from "@/components/control/controlcard/forms/LightValueForm.tsx";
import { HeatingValueForm } from "../controlcard/forms/HeatingValueForm"
import {LockValueForm} from "@/components/control/controlcard/forms/LockValueForm.tsx";
import { AudioValueForm } from "../controlcard/forms/AudioValueForm"

interface ControlMapFloorPlanProps {
    floor: Floor | undefined
}

export function ControlMapFloorPlan({ floor }: ControlMapFloorPlanProps) {
    const [activeControl, setActiveControl] = useState<Control | null>(null)

    return (
        <div className="w-fit h-fit relative">
            {floor && (
                <div
                    className="floor-plan"
                    style={{
                        width: `${floor.width * SCALE}px`,
                        height: `${floor.height * SCALE}px`,
                    }}
                >
                    {floor.rooms.map((room: Room) => (
                        <RoomPlan
                            key={room.id}
                            room={room}
                            onControlClick={(control) => setActiveControl(control)}
                        />
                    ))}
                </div>
            )}

            {/* Conditional rendering van form */}
            {activeControl && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        {activeControl.type === "light" && <LightValueForm control={activeControl} />}
                        {activeControl.type === "heating" && <HeatingValueForm control={activeControl} />}
                        {activeControl.type === "lock" && <LockValueForm control={activeControl} />}
                        {activeControl.type === "audio" && <AudioValueForm control={activeControl} />}
                        <button
                            className="mt-4 px-4 py-2 border rounded"
                            onClick={() => setActiveControl(null)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
