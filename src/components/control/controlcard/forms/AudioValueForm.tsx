import { useForm } from "react-hook-form"
import { Slider } from "@/components/ui/slider"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import type { Control, AudioValue } from "@/model/Control"
import { useUpdateControl } from "@/hooks/useControls.ts"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

interface AudioValueFormProps {
    control: Control
}

const schema = z.object({
    playlist: z.string(),
    volume: z.number().min(0).max(100),
})

const playlists = ["Classic", "Rock", "Jazz", "Pop", "Hip-Hop"]

export function AudioValueForm({ control }: AudioValueFormProps) {
    const form = useForm<AudioValue>({
        defaultValues: control.value as AudioValue,
        resolver: zodResolver(schema),
    })
    const { updateControl } = useUpdateControl()
    const { watch, setValue } = form

    const volume = watch("volume")
    const playlist = watch("playlist")

    function handleSubmit() {
        const updatedControl: Control = {
            ...control,
            value: form.getValues(),
        }
        updateControl(updatedControl)
    }

    return (
        <form className="space-y-4">
            {/* Playlist select */}
            <div className="flex flex-col">
                <label className="font-medium mb-1">Playlist</label>
                <NativeSelect
                    value={playlist}
                    onChange={(e) => {
                        setValue("playlist", e.target.value)
                        handleSubmit()
                    }}
                >
                    <NativeSelectOption value="">None</NativeSelectOption>
                    {playlists.map((pl) => (
                        <NativeSelectOption key={pl} value={pl}>
                            {pl}
                        </NativeSelectOption>
                    ))}
                </NativeSelect>
            </div>

            {/* Volume slider */}
            <div className="flex flex-col">
                <label className="font-medium mb-1">Volume ({volume}%)</label>
                <Slider
                    value={[volume]}
                    onValueChange={(val) => setValue("volume", val[0])}
                    onValueCommit={() => handleSubmit()}
                    min={0}
                    max={100}
                />
            </div>
        </form>
    )
}
