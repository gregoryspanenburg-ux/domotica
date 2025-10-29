import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { useControls } from "@/hooks/useControls"
import { useUpdateScene } from "@/hooks/useScenes"
import type { Scene } from "@/model/Scene"
import type {
    Control,
    ControlValue,
    LightValue,
    HeatingValue,
    LockValue,
    AudioValue,
} from "@/model/Control"
import { cn } from "@/lib/utils"
import { Lightbulb, Lock, Thermometer, Music } from "lucide-react"

interface SceneControlFormProps {
    scene: Scene
    closeForm: () => void
}

const schema = z.object({
    selectedControls: z.array(
        z.object({
            controlId: z.string(),
            type: z.enum(["light", "heating", "lock", "audio"]),
            value: z.any(),
        })
    ),
})

type FormValues = z.infer<typeof schema>

export function SceneControlForm({ scene, closeForm }: SceneControlFormProps) {
    const { controls } = useControls()
    const { updateScene } = useUpdateScene()

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            selectedControls: scene.controls.length
                ? scene.controls.map((c) => ({ ...c }))
                : [],
        },
    })

    const selectedControls = form.watch("selectedControls")

    function getDefaultValue(control: Control): ControlValue {
        switch (control.type) {
            case "light":
                return { on: false, brightness: 100 } as LightValue
            case "heating":
                return { temperature: 20 } as HeatingValue
            case "lock":
                return { locked: true } as LockValue
            case "audio":
                return { playlist: "", volume: 50 } as AudioValue
        }
    }

    function handleSubmit(values: FormValues) {
        const updatedScene: Scene = {
            ...scene,
            controls: values.selectedControls.map((c) => ({
                controlId: c.controlId,
                type: c.type,
                value: c.value,
            })),
        }
        updateScene(updatedScene)
        closeForm()
    }

    const renderIcon = (type: Control["type"]) => {
        const iconProps = "h-4 w-4 text-primary"
        switch (type) {
            case "light":
                return <Lightbulb className={iconProps} />
            case "heating":
                return <Thermometer className={iconProps} />
            case "lock":
                return <Lock className={iconProps} />
            case "audio":
                return <Music className={iconProps} />
        }
    }

    return (
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 p-1 w-full  flex flex-col flex-1 overflow-hidden">
            <div className="rounded-lg border border-border bg-card p-2 flex-1 overflow-y-auto">
                <div className="space-y-4">
                    {controls?.map((control) => {
                        const idx = selectedControls.findIndex(c => c.controlId === control.id)
                        const isSelected = idx !== -1
                        const controlValue = isSelected ? selectedControls[idx].value : getDefaultValue(control)

                        return (
                            <div
                                key={control.id}
                                className={cn(
                                    "rounded-lg border bg-card text-card-foreground p-4 transition-all duration-300 shadow-sm",
                                    "hover:border-primary/40 hover:shadow-md",
                                    isSelected && "ring-1 ring-primary/40"
                                )}
                            >
                                {/* Header met icon, naam en switch */}
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2 text-sm font-medium">
                                        {renderIcon(control.type)}
                                        <span>{control.name}</span>
                                        <span className="text-muted-foreground text-xs">
                    ({control.type})
                  </span>
                                    </div>
                                    <Switch
                                        checked={isSelected}
                                        onCheckedChange={(checked) => {
                                            const current = form.getValues().selectedControls
                                            if (checked) {
                                                form.setValue("selectedControls", [
                                                    ...current,
                                                    { controlId: control.id, type: control.type, value: getDefaultValue(control) },
                                                ])
                                            } else {
                                                form.setValue(
                                                    "selectedControls",
                                                    current.filter((c) => c.controlId !== control.id)
                                                )
                                            }
                                        }}
                                    />
                                </div>

                                {/* UI voor geselecteerde controls */}
                                {isSelected && (
                                    <div className="mt-3 grid gap-3 transition-all duration-300">
                                        {/* Light */}
                                        {control.type === "light" && (
                                            <>
                                                <div className="flex justify-between items-center">
                                                    <label className="text-sm">Power</label>
                                                    <Switch
                                                        checked={(controlValue as LightValue).on}
                                                        onCheckedChange={(val) => {
                                                            const updated = [...selectedControls]
                                                            updated[idx].value = { ...(controlValue as LightValue), on: val }
                                                            form.setValue("selectedControls", updated)
                                                        }}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm">
                                                        Brightness: {(controlValue as LightValue).brightness}%
                                                    </label>
                                                    <Slider
                                                        value={[(controlValue as LightValue).brightness]}
                                                        onValueChange={(val) => {
                                                            const updated = [...selectedControls]
                                                            updated[idx].value = { ...(controlValue as LightValue), brightness: val[0] }
                                                            form.setValue("selectedControls", updated)
                                                        }}
                                                        min={0}
                                                        max={100}
                                                    />
                                                </div>
                                            </>
                                        )}

                                        {/* Heating */}
                                        {control.type === "heating" && (
                                            <div>
                                                <label className="text-sm">
                                                    Temperature: {(controlValue as HeatingValue).temperature}°C
                                                </label>
                                                <Slider
                                                    value={[(controlValue as HeatingValue).temperature]}
                                                    onValueChange={(val) => {
                                                        const updated = [...selectedControls]
                                                        updated[idx].value = { ...(controlValue as HeatingValue), temperature: val[0] }
                                                        form.setValue("selectedControls", updated)
                                                    }}
                                                    min={10}
                                                    max={30}
                                                />
                                            </div>
                                        )}

                                        {/* Lock */}
                                        {control.type === "lock" && (
                                            <div className="flex justify-between items-center">
                                                <label className="text-sm">Locked</label>
                                                <Switch
                                                    checked={(controlValue as LockValue).locked}
                                                    onCheckedChange={(val) => {
                                                        const updated = [...selectedControls]
                                                        updated[idx].value = { ...(controlValue as LockValue), locked: val }
                                                        form.setValue("selectedControls", updated)
                                                    }}
                                                />
                                            </div>
                                        )}

                                        {/* Audio */}
                                        {control.type === "audio" && (
                                            <>
                                                <div>
                                                    <label className="text-sm">Playlist</label>
                                                    <NativeSelect
                                                        value={(controlValue as AudioValue).playlist}
                                                        onChange={(e) => {
                                                            const updated = [...selectedControls]
                                                            updated[idx].value = { ...(controlValue as AudioValue), playlist: e.target.value }
                                                            form.setValue("selectedControls", updated)
                                                        }}
                                                    >
                                                        <NativeSelectOption value="">None</NativeSelectOption>
                                                        {["Classic", "Rock", "Jazz", "Pop", "Hip-Hop"].map(pl => (
                                                            <NativeSelectOption key={pl} value={pl}>{pl}</NativeSelectOption>
                                                        ))}
                                                    </NativeSelect>
                                                </div>
                                                <div>
                                                    <label className="text-sm">Volume: {(controlValue as AudioValue).volume}%</label>
                                                    <Slider
                                                        value={[(controlValue as AudioValue).volume]}
                                                        onValueChange={(val) => {
                                                            const updated = [...selectedControls]
                                                            updated[idx].value = { ...(controlValue as AudioValue), volume: val[0] }
                                                            form.setValue("selectedControls", updated)
                                                        }}
                                                        min={0}
                                                        max={100}
                                                    />
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>


            <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <Button type="button" variant="outline" onClick={closeForm}>
                    Cancel
                </Button>
                <Button type="submit" className="bg-primary text-primary-foreground hover:opacity-90">
                    Save Controls
                </Button>
            </div>
        </form>
    )

}
