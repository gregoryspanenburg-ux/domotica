import axios from "axios";
import type {Floor} from "@/model/Floor.ts";
import type {Control} from "@/model/Control.ts";
import type {Scene} from "@/model/Scene.ts";
import type {TimeSlot} from "@/model/TimeSlot.ts";

/*
*       Floors + rooms
* */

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


/*
*       Controls
* */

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


/*
*       Scenes
* */

export async function getAllScenes(){
    const {data: scenes} = await axios.get<Scene[]>("/scenes");
    return scenes;

}

export async function getSceneById(sceneId:string){
    const {data: scene} = await axios.get<Scene>(`/scenes/${sceneId}`);
    return scene;
}

export async function postScene(scene: Scene){
    const {data: addedScene} = await axios.post("/scenes", scene);
    return addedScene;
}

export async function putScene(scene: Scene){
    const {data: updatedScene} = await axios.put(`/scenes/${scene.id}`, scene);
    return updatedScene;
}

export async function deleteScene(scene: Scene){
    const {data: updatedScene} = await axios.delete(`/scenes/${scene.id}`);
    return updatedScene;
}



/*
*       TimeSlots
* */

export async function getAllTimeSlots() {
    const { data: timeSlots } = await axios.get<TimeSlot[]>("/timeSlots");
    return timeSlots;
}

export async function getTimeSlotById(timeSlotId: string) {
    const { data: timeSlot } = await axios.get<TimeSlot>(`/timeSlots/${timeSlotId}`);
    return timeSlot;
}

export async function postTimeSlot(timeSlot: TimeSlot) {
    const { data: addedTimeSlot } = await axios.post("/timeSlots", timeSlot);
    return addedTimeSlot;
}

export async function putTimeSlot(timeSlot: TimeSlot) {
    const { data: updatedTimeSlot } = await axios.put(`/timeSlots/${timeSlot.id}`, timeSlot);
    return updatedTimeSlot;
}

export async function deleteTimeSlot(timeSlot: TimeSlot) {
    const { data: deletedTimeSlot } = await axios.delete(`/timeSlots/${timeSlot.id}`);
    return deletedTimeSlot;
}




