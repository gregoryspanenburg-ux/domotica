import axios from "axios";
import type {Floor} from "@/model/Floor.ts";
import type {Control} from "@/model/Control.ts";


export async function getAllFloors(){
    const {data: floors} = await axios.get<Floor[]>("/floors");
    return floors;
}

export async function getFloorById(id:string){
    const {data: floor} = await axios.get<Floor>(`/floors/${id}`);
    return floor;
}

export async function postFloor(floor: Floor){
    const {data: addedFloor} = await axios.post("/floors", floor);
    return addedFloor;
}

export async function putFloor(floor: Floor){
    const {data: updatedFloor} = await axios.put(`/floors/${floor.id}`, floor);
    return updatedFloor;
}

export async function deleteFloor(floor: Floor) {
    if (floor.rooms.length > 0) {
        await Promise.all(
            floor.rooms.map(room => deleteControlsOfRoomId(room.id))
        );
    }

    const { data: deletedFloor } = await axios.delete(`/floors/${floor.id}`);
    return deletedFloor;
}


export async function getAllControls(){
    const {data: controls} = await axios.get<Control[]>("/controls");
    return controls;
}

export async function getAllControlsByRoomId(roomId:string){
    const {data: controls} = await axios.get<Control[]>(`/controls?roomId=${roomId}`);
    return controls;
}

export async function postControl(control: Control){
    const {data: addControl} = await axios.post(`/controls`, control);
    return addControl;
}

export async function putControl(control: Control){
    const {data: updatedControl} = await axios.put(`/controls/${control.id}`, control);
    return updatedControl;
}

export async function deleteControl(controlId:string){
    const {data: deletedControl} = await axios.delete(`/controls/${controlId}`);
    return deletedControl;
}

export async function deleteControlsOfRoomId (roomId: string) {
    const controls  = await getAllControlsByRoomId(roomId)
     await Promise.all(controls.map(c => axios.delete(`/controls/${c.id}`)));
    return roomId
}
