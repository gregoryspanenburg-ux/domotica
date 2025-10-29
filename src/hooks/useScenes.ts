import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {deleteScene, getAllScenes, getSceneById, postScene, putScene} from "@/services/domoticaService.ts";
import type {Floor} from "@/model/Floor.ts";
import type {Scene} from "@/model/Scene.ts";


export function useScenes(){
    const {isLoading, isError, data: scenes} = useQuery({
        queryKey: ["scenes"],
        queryFn: () => getAllScenes()
    })

    return {
        isLoading,
        isError,
        scenes
    }
}

export function useScene(sceneId: string){
    const {isLoading, isError, data: scene} = useQuery({
        queryKey: ["scenes", sceneId],
        queryFn: () => getSceneById(sceneId)
    })

    return {
        isLoading,
        isError,
        scene
    }
}

export function useAddScene(){
    const queryClient = useQueryClient()

    const {mutate: addScene, isPending, isError, error} = useMutation({
        mutationFn: (scene: Scene) => postScene(scene),
        onSuccess: async (floor: Floor) => {
            await queryClient.invalidateQueries({queryKey: ["scenes"]})
            await queryClient.invalidateQueries({queryKey: ["scenes", floor.id]})
        }
    })

    return {addScene, isPending, isError, error}
}

export function useUpdateScene(){
    const queryClient = useQueryClient()

    const {mutate: updateScene, isPending, isError, error} = useMutation({
        mutationFn: (scene: Scene) => putScene(scene),
        onSuccess: async (scene: Scene) => {
            await queryClient.invalidateQueries({queryKey: ["scenes"]})
            await queryClient.invalidateQueries({queryKey: ["scenes", scene.id]})
        }
    })

    return {updateScene, isPending, isError, error}
}

export function useDeleteScene(){
    const queryClient = useQueryClient()

    const {mutate: deletedScene, isPending, isError, error} = useMutation({
        mutationFn: (scene: Scene) => deleteScene(scene),
        onSuccess: async (scene: Scene) => {
            await queryClient.invalidateQueries({queryKey: ["scenes"]})
            await queryClient.invalidateQueries({queryKey: ["scenes", scene.id]})
        }
    })

    return {deletedScene, isPending, isError, error}
}