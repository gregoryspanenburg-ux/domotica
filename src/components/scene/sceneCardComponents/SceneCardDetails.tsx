import {useScene} from "@/hooks/useScenes.ts";

interface SceneCardDetailsProps{
    sceneId: string
}

export function SceneCardDetails({sceneId}: SceneCardDetailsProps){

    const {scene} = useScene(sceneId);




    return (<>
        <img
            src={scene?.image || "https://www.marthastewart.com/thmb/JRz_1xuYkDpNhhCvi5_i9dbIwIg=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/ms-cozy-living-room-ideas-heidi-harris-d20b6776355843cea943bafdd6a94f44.jpg"}
            alt={scene?.name}
            className="w-full h-32 object-cover rounded-md mb-4 border border-[var(--border)] shadow-sm"
        />
        <h3 className="text-lg font-semibold text-[var(--foreground)]">{scene?.name}</h3>
        {scene?.description && (
            <p className="text-[var(--muted-foreground)] text-sm mt-1 text-center">{scene?.description}</p>
        )}
        <span
            className={`mt-2 px-2 py-1 text-xs rounded-full ${
                scene?.isActive ? "bg-green-500 text-[var(--card-foreground)]" : "bg-[var(--destructive)] text-[var(--card-foreground)]"
            }`}
        >
                {scene?.isActive ? "Active" : "Inactive"}
            </span>
    </>)
}