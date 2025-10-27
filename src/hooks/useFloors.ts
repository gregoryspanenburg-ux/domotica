import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {deleteFloor, getAllFloors, getFloorById, postFloor, putFloor} from "@/services/domoticaService.ts";
import type {Floor} from "@/model/Floor.ts";


export function useFloors(){
    const {isLoading, isError, data: floors} = useQuery({
        queryKey: ["floors"],
        queryFn: () => getAllFloors()
    })

    return {
        isLoading,
        isError,
        floors
    }
}

export function useFloor(id: string){
    const {isLoading, isError, data: floor} = useQuery({
        queryKey: ['floors', id],
        queryFn: () => getFloorById(id),
    })
    return {
        isLoading,
        isError,
        floor,
    }
}

export function useAddFloor(){
    const queryClient = useQueryClient()

    const {mutate: addFloor, isPending, isError, error} = useMutation({
        mutationFn: (floor: Floor) => postFloor(floor),
        onSuccess: async (floor: Floor) => {
            await queryClient.invalidateQueries({queryKey: ["floors"]})
            await queryClient.invalidateQueries({queryKey: ["floors", floor.id]})
        }
    })

    return {addFloor, isPending, isError, error}
}

export function useUpdateFloor(){
    const queryClient = useQueryClient()

    const {mutate: updateFloor, isPending, isError, error} = useMutation({
        mutationFn: (floor: Floor) => putFloor(floor),
        onSuccess: async (floor: Floor) => {
            await queryClient.invalidateQueries({queryKey: ["floors"]})
            await queryClient.invalidateQueries({queryKey: ["floors", floor.id]})
        }
    })

    return {updateFloor, isPending, isError, error}
}

export function useDeleteFloor(){
    const queryClient = useQueryClient()

    const {mutate: deletedFloor, isPending, isError, error} = useMutation({
        mutationFn: (floor: Floor) => deleteFloor(floor),
        onSuccess: async (floor: Floor) => {
            await queryClient.invalidateQueries({queryKey: ["floors"]})
            await queryClient.invalidateQueries({queryKey: ["floors", floor.id]})
        }
    })

    return {deletedFloor, isPending, isError, error}
}