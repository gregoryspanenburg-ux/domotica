import { useForm } from "react-hook-form"
import { Switch } from "@/components/ui/switch"
import type { Control, LockValue } from "@/model/Control"
import { useUpdateControl } from "@/hooks/useControls.ts"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

interface LockValueFormProps {
    control: Control
}

const schema = z.object({
    locked: z.boolean(),
})

export function LockValueForm({ control }: LockValueFormProps) {
    const form = useForm<LockValue>({
        defaultValues: control.value as LockValue,
        resolver: zodResolver(schema),
    })
    const { updateControl } = useUpdateControl()
    const { watch, setValue } = form

    const locked = watch("locked")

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
                <label className="font-medium">Lock</label>
                <Switch
                    checked={locked}
                    onCheckedChange={(checked) => {
                        setValue("locked", checked)
                        handleSubmit() // live update
                    }}
                />
            </div>
        </form>
    )
}
