import { useForm } from "react-hook-form"
import { Slider } from "@/components/ui/slider"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import type { Control, HeatingValue } from "@/model/Control"
import { useUpdateControl } from "@/hooks/useControls.ts"

const MIN_TEMP = 10
const MAX_TEMP = 30

interface HeatingValueFormProps {
    control: Control
}

const schema = z.object({
    temperature: z.number().min(MIN_TEMP).max(MAX_TEMP),
})

export function HeatingValueForm({ control }: HeatingValueFormProps) {
    const form = useForm<HeatingValue>({
        defaultValues: control.value as HeatingValue,
        resolver: zodResolver(schema),
    })
    const { updateControl } = useUpdateControl()
    const { watch, setValue } = form

    const temperature = watch("temperature")

    function handleSubmit() {
        const updatedControl: Control = {
            ...control,
            value: form.getValues(),
        }
        updateControl(updatedControl)
    }

    return (
        <form className="space-y-4">
            <div className="flex flex-col">
                <label className="font-medium mb-1">Temperature ({temperature}°C)</label>
                <Slider
                    value={[temperature]}
                    onValueChange={(val) => setValue("temperature", val[0])}
                    onValueCommit={() => handleSubmit()}
                    min={MIN_TEMP}
                    max={MAX_TEMP}
                />
            </div>
        </form>
    )
}
