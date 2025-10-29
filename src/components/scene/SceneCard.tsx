import type { Scene } from "@/model/Scene.ts";
import { useState } from "react";
import { SceneForm } from "@/components/scene/forms/SceneForm.tsx";
import { SceneControlForm } from "@/components/scene/forms/SceneControlForm.tsx";
import {SceneCardToolbar} from "@/components/scene/sceneCardComponents/SceneCardToolbar.tsx";
import {SceneCardDetails} from "@/components/scene/sceneCardComponents/SceneCardDetails.tsx";

interface SceneCardProps {
    scene: Scene;
}

export function SceneCard({ scene }: SceneCardProps) {
    const [showUpdateForm, setShowUpdateForm] = useState(false);
    const [showAddControlForm, setShowAddControlForm] = useState(false);


    return (
        <div className="relative flex flex-col items-center bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-4 hover:shadow-lg transition-all duration-300 group">

            <SceneCardToolbar scene={scene} showUpdateForm={showUpdateForm} setShowUpdateForm={setShowUpdateForm} showAddControlForm={showAddControlForm} setShowAddControlForm={setShowAddControlForm} />

            <SceneCardDetails sceneId={scene.id}/>

            {showUpdateForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <SceneForm closeForm={() => setShowUpdateForm(false)} scene={scene} />
                    </div>
                </div>
            )}


            {showAddControlForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden flex flex-col space-y-6">
                        <SceneControlForm scene={scene} closeForm={() => setShowAddControlForm(false)} />
                    </div>
                </div>

            )}

        </div>
    );
}
