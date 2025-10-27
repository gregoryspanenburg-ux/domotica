import type {Floor} from "@/model/Floor.ts";
import "./floorPlan.scss"
import type {Room} from "@/model/Room.ts";
import {RoomPlan} from "@/components/room/RoomPlan.tsx";
import {useEffect, useState} from "react";
import ControlForm from "@/components/control/ControlForm.tsx";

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

            console.log("Klik positie in pixels:", xInDiv, yInDiv);
            console.log("Klik positie in %:", xPercent.toFixed(2), yPercent.toFixed(2));

            setControlForm(!showControlForm);
            setPositionX(xPercent);
            setPositionY(yPercent);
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
                    top: `${floor.y * 10}%`,
                    left: `${floor.x * 10}%`,
                    width: `${floor.width*3}vw`,
                    height: `${floor.height*3}vw`,
                }}>
                    {
                        floor.rooms.map((room: Room) => (
                            <RoomPlan room={room}/>
                        ))
                    }
                </div>
            }
            { showControlForm &&
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <ControlForm
                            closeForm={() => setControlForm(false)}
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

