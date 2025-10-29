import { useControls } from "@/hooks/useControls"
import { useUpdateControl } from "@/hooks/useControls.ts"
import type {Scene} from "@/model/Scene.ts";
import {useUpdateScene} from "@/hooks/useScenes.ts";

export function useSceneActivation() {
    const { controls } = useControls()
    const { updateControl } = useUpdateControl()
    const {updateScene} = useUpdateScene()

    function activateScene(scene: Scene) {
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
