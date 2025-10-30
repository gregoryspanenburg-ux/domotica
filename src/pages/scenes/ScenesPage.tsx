import {ScrollArea} from "@radix-ui/react-scroll-area";
import {useScenes} from "@/hooks/useScenes.ts";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";
import {SceneCard} from "@/components/scene/SceneCard.tsx";
import {AddSceneCard} from "@/components/scene/AddSceneCard.tsx";
import {useState} from "react";
import { SceneForm } from "@/components/scene/forms/SceneForm.tsx";
import {useUser} from "@/context/UserContext.tsx";

interface ScenesPageProps {
    setTitle: (title: string) => void
}

export function ScenesPage({setTitle}: ScenesPageProps) {

    const {user} = useUser();
    const {scenes, isLoading, isError} = useScenes()
    const [showAddSceneForm, setShowAddSceneForm] = useState(false);

    if(isLoading) return <LoadingScreen/>

    if (isError) return <p>Something went wrong :(</p>

    setTitle("Scenes")

    return(
        <div className="w-full h-full p-6">
            <ScrollArea className="h-full w-full rounded-lg bg-[var(--card)] p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    { user?.role === "admin" &&
                        scenes?.filter(s => s.isGlobal === true).map((scene) => (
                            <SceneCard key={scene.name} scene={scene} />
                        ))
                    }
                    { user?.role === "user" &&
                        scenes?.map((scene) => (
                            <SceneCard key={scene.name} scene={scene} />
                        ))
                    }

                    <AddSceneCard setShowSceneForm={setShowAddSceneForm} />
                </div>
            </ScrollArea>
            { showAddSceneForm &&
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <SceneForm closeForm={() => setShowAddSceneForm(false)}/>
                    </div>
                </div>
            }

        </div>
    )
}