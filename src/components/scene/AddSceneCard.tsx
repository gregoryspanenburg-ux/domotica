
interface AddSceneCardProps{
    setShowSceneForm: (value: boolean) => void;
}

export function AddSceneCard({setShowSceneForm}: AddSceneCardProps) {
    return (
        <div onClick={() => setShowSceneForm(true)} className="flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-xl p-5 cursor-pointer hover:border-primary hover:bg-gray-50 transition-all duration-200">
            <div className="text-3xl font-bold text-gray-400 mb-2">+</div>
            <p className="text-gray-500 text-center">Add Scene</p>
        </div>
    );
}