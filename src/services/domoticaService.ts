import axios from "axios";
import type {Floor} from "@/model/Floor.ts";


export async function getAllFloors(){
    const {data: floors} = await axios.get<Floor[]>("/floors");
    return floors;
}

export async function postFloor(floor: Floor){
    const {data: addedFloor} = await axios.post("/floors", floor);

    return addedFloor;
}