import type {Floor} from "@/model/Floor.ts";
import "./floorPlan.scss"
import type {Room} from "@/model/Room.ts";
import {RoomPlan} from "@/components/room/RoomPlan.tsx";
import {useEffect, useState} from "react";
import ControlForm from "@/components/control/ControlForm.tsx";
import {SCALE} from "@/model/metrics.ts";

interface FloorPlanProps{
    floor: Floor | undefined;
}


export function FloorPlan({floor}: FloorPlanProps){
    const [showControlForm, setControlForm] =useState(false);
    const [showPositionX, setPositionX] =useState(0);
    const [showPositionY, setPositionY] =useState(0);
    const [showClickedRoom, setClickedRoom] =useState("");

    useEffect(() =>{
        function handleClick(e: MouseEvent) {
            const target = e.target as HTMLDivElement;

            setClickedRoom(target.dataset.roomId!);

            const rect = target.getBoundingClientRect();

            const xInDiv = e.clientX - rect.left;
            const yInDiv = e.clientY - rect.top;

            const xPercent = (xInDiv / rect.width) * 100;
            const yPercent = (yInDiv / rect.height) * 100;

            setControlForm(!showControlForm);
            setPositionX(Number(xPercent.toFixed(2)));
            setPositionY(Number(yPercent.toFixed(2)));
        }

        const roomDivs = document.querySelectorAll(".room-plan") as NodeListOf<HTMLDivElement>;
        roomDivs.forEach(div => div.addEventListener("click", handleClick));

        return () => {
            roomDivs.forEach(div => div.removeEventListener("click", handleClick));
        };
    }, [floor, showControlForm])


    return(
        <div className="w-full h-full relative">
            { floor &&
                <div className="absolute floor-plan" style={{
                    top: `${floor.y * SCALE}px`,
                    left: `${floor.x * SCALE}px`,
                    width: `${floor.width * SCALE}px`,
                    height: `${floor.height * SCALE}px`,
                }}>
                    {
                        floor.rooms.map((room: Room) => (
                            <RoomPlan key={room.id} room={room} onControlClick={() => {}}/>
                        ))
                    }
                </div>
            }
            { showControlForm &&
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <ControlForm
                            closeForm={() => setControlForm(false)}
                            closeConfig={() => {}}
                            position_x={showPositionX}
                            position_y={showPositionY}
                            roomId={showClickedRoom}
                        />
                    </div>
                </div>
            }
        </div>
    )
}

