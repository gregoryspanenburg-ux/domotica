import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    deleteControl, deleteControlsOfRoomId,
    getAllControls,
    getAllControlsByRoomId,
    postControl,
    putControl
} from "@/services/domoticaService.ts";
import type { Control} from "@/model/Control.ts";



export function useControls(){
    const {isLoading, isError, data: controls} = useQuery({
        queryKey: ["controls"],
        queryFn: () => getAllControls()
    })

    return {
        isLoading,
        isError,
        controls
    }
}

export function useControlsOfRoom(roomId: string){
    const {isLoading, isError, data: controlsOfRoom} = useQuery({
        queryKey: ["controls", roomId ],
        queryFn: () => getAllControlsByRoomId(roomId),
        enabled: !!roomId
    })

    return {
        isLoading,
        isError,
        controlsOfRoom
    }
}

export function useAddControl(){
    const queryClient = useQueryClient()

    const {mutate: addControl, isPending, isError, error} = useMutation({
        mutationFn: (control: Control) => postControl(control),
        onSuccess: async (control: Control) => {
            await queryClient.invalidateQueries({queryKey: ["controls"]})
            await queryClient.invalidateQueries({queryKey: ["controls", control.id]})
        }
    })

    return {addControl, isPending, isError, error}
}

export function useUpdateControl(){
    const queryClient = useQueryClient()

    const {mutate: updateControl, isPending, isError, error} = useMutation({
        mutationFn: (control: Control) => putControl(control),
        onSuccess: async (control: Control) => {
            await queryClient.invalidateQueries({queryKey: ["controls"]})
            await queryClient.invalidateQueries({queryKey: ["controls", control.id]})
        }
    })

    return {updateControl, isPending, isError, error}
}

export function useDeleteControl(){
    const queryClient = useQueryClient()

    const {mutate: deletedControl, isPending, isError, error} = useMutation({
        mutationFn: (control: Control) => deleteControl(control.id),
        onSuccess: async (control: Control) => {
            await queryClient.invalidateQueries({queryKey: ["controls"]})
            await queryClient.invalidateQueries({queryKey: ["controls", control.id]})
        }
    })

    return {deletedControl, isPending, isError, error}
}



export function useDeleteControlByRoomId(){
    const queryClient = useQueryClient()

    const {mutate: deletedControl, isPending, isError, error} = useMutation({
        mutationFn: (roomId: string) => deleteControlsOfRoomId(roomId),
        onSuccess: async (roomId: string) => {
            await queryClient.invalidateQueries({queryKey: ["controls"]})
            await queryClient.invalidateQueries({queryKey: ["controls", roomId]})
        }
    })

    return {deletedControl, isPending, isError, error}
}