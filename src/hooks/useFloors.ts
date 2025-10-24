import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getAllFloors, postFloor} from "@/services/domoticaService.ts";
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

export function useAddFloor(){
    const queryClient = useQueryClient()

    const {mutate: addFloor, isPending, isError, error} = useMutation({
        mutationFn: (floor: Floor) => postFloor(floor),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ["floors"]})
            // todo: als ik een functie heb die floor ophaald per ID zeker die cache ook legen!
        }
    })

    return {addFloor, isPending, isError, error}
}