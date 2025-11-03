import { useControls } from "@/hooks/useControls"
import { useUpdateControl } from "@/hooks/useControls.ts"
import type {Scene} from "@/model/Scene.ts";
import {useScenes, useUpdateScene} from "@/hooks/useScenes.ts";

export function useSceneActivation() {
    const { controls } = useControls()
    const { updateControl } = useUpdateControl()
    const {updateScene} = useUpdateScene()
    const {scenes} = useScenes()

    function activateScene(scene: Scene) {

        // deactivate other possible active scene
        const activeScene: Scene | undefined = scenes?.find(s => s.isActive)
        if(activeScene) deactivateScene(activeScene)

        // activate given scene
        scene.controls.forEach((cs) => {
            const control = controls?.find(c => c.id === cs.controlId)
            if (!control) return

            control.value = cs.value
            updateControl(control)
        })
        scene.isActive = true;
        updateScene(scene)
    }

    function deactivateScene(scene: Scene) {
        console.log("Deactivating scene", scene)
        scene.controls.forEach((cs) => {
            const control = controls?.find(c => c.id === cs.controlId)
            if (!control) return

            control.value = control.defaultValue


            updateControl(control)
        })
        scene.isActive = false;
        updateScene(scene)

    }

    return { activateScene, deactivateScene }
}
