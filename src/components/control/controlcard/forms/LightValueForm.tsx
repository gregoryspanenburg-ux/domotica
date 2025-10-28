import { useForm } from "react-hook-form"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import type { Control, LightValue } from "@/model/Control"
import { useUpdateControl } from "@/hooks/useControls.ts"

interface LightValueFormProps {
    control: Control
}

const schema = z.object({
    on: z.boolean(),
    brightness: z.number().min(0).max(100),
})

export function LightValueForm({ control }: LightValueFormProps) {
    const form = useForm<LightValue>({
        defaultValues: control.value as LightValue,
        resolver: zodResolver(schema),
    })
    const { updateControl } = useUpdateControl()
    const { watch, setValue } = form

    const on = watch("on")
    const brightness = watch("brightness")


    function handleSubmit() {
        const updatedControl: Control = {
            ...control,
            value: form.getValues(),
        }
        updateControl(updatedControl)
    }

    return (
        <form className="space-y-4">

            <div className="flex items-center justify-between">
                <label className="font-medium">Light</label>
                <Switch
                    checked={on}
                    onCheckedChange={(checked) => {
                        setValue("on", checked)
                        handleSubmit()
                    }}
                />
            </div>


            <div className="flex flex-col">
                <label className="font-medium mb-1">Brightness ({brightness}%)</label>
                <Slider
                    value={[brightness]}
                    onValueChange={(val) => setValue("brightness", val[0])} // realtime UI
                    onValueCommit={(val) => {
                        const updatedControl = {
                            ...control,
                            value: { ...form.getValues(), brightness: val[0] },
                        }
                        updateControl(updatedControl) // alleen bij release
                    }}
                    min={0}
                    max={100}
                />

            </div>
        </form>
    )
}
