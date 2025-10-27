import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getAllControls, postControl} from "@/services/domoticaService.ts";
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