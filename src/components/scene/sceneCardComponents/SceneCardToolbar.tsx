import {Button} from "@/components/ui/button.tsx";
import {Plus, Power, Settings, Trash} from "lucide-react";
import {toast} from "sonner";
import {useDeleteScene} from "@/hooks/useScenes.ts";
import {useSceneActivation} from "@/hooks/useSceneActivation.ts";
import type {Scene} from "@/model/Scene.ts";
import {useUser} from "@/context/UserContext.tsx";

interface SceneCardToolbarProps {
    scene: Scene
    showUpdateForm: boolean
    setShowUpdateForm: (value: boolean) => void
    showAddControlForm: boolean
    setShowAddControlForm: (value: boolean) => void
}

export function SceneCardToolbar({scene,showUpdateForm, setShowUpdateForm, showAddControlForm, setShowAddControlForm}: SceneCardToolbarProps) {
    const {user} = useUser();
    const { deletedScene } = useDeleteScene();
    const { activateScene, deactivateScene } = useSceneActivation();

    return (
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
                variant="ghost"
                size="sm"
                className={`p-2 ${scene.isActive ? "bg-green-500 text-white" : "bg-[var(--muted)] text-[var(--foreground)]"}`}
                onClick={() => {
                    if (scene.isActive) {
                        deactivateScene(scene);
                    } else {
                        activateScene(scene);
                    }
                }}
                title={scene.isActive ? "Deactivate Scene" : "Activate Scene"}
            >
                <Power className="w-4 h-4" />
            </Button>

            { ((user?.role === "admin") || (user?.role === "user" && !scene.isGlobal)) &&
            <>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowUpdateForm(!showUpdateForm)}
                    className="p-2 bg-[var(--muted)] text-[var(--foreground)]"
                    title="Scene Settings"
                >
                    <Settings className="w-4 h-4" />
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddControlForm(!showAddControlForm)}
                    className="p-2 bg-[var(--muted)] text-[var(--foreground)]"
                    title="Add/Edit Controls"
                >
                    <Plus className="w-4 h-4" />
                </Button>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                        toast.success("Scene Deleted!", {
                            description: `Scene ${scene.name} has been deleted successfully`,
                        });
                        deletedScene(scene);
                    }}
                    className="p-2 bg-[var(--muted)] text-[var(--foreground)]"
                    title="Remove Scene"
                >
                    <Trash className="w-4 h-4" />
                </Button>
            </>
            }
        </div>
    )
}