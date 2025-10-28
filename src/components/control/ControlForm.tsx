import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select.tsx"
import { v4 as uuidv4 } from "uuid"

import type { Control, ControlType, ControlValue } from "@/model/Control.ts"
import { useAddControl, useDeleteControl, useUpdateControl } from "@/hooks/useControls.ts"
import { LoadingScreen } from "@/components/LoadingScreen.tsx"
import { useEffect } from "react"

const formSchema = z.object({
    name: z.string().min(1, "Control name is required"),
    upc: z.string().min(1, "UPC code is required"),
    type: z.enum(["light", "heating", "lock", "audio"]),
    description: z.string().optional(),
    x: z.number().min(0).max(100),
    y: z.number().min(0).max(100),
})

interface ControlFormProps {
    closeForm: () => void
    closeConfig: () => void
    roomId: string
    position_x: number
    position_y: number
    control?: Control
}

export default function ControlForm({
                                        closeForm,
                                        closeConfig,
                                        roomId,
                                        position_x,
                                        position_y,
                                        control,
                                    }: ControlFormProps) {
    const { addControl, isPending, isError, error } = useAddControl()
    const { updateControl } = useUpdateControl()
    const { deletedControl } = useDeleteControl()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: control ? control.name : "",
            upc: control ? control.upc : "",
            type: control ? control.type : "light",
            description: control ? control.description || "" : "",
            x: control ? control.x : position_x,
            y: control ? control.y : position_y,
        },
    })

    useEffect(() => {
        form.reset(
            control
                ? {
                    name: control.name,
                    upc: control.upc,
                    type: control.type,
                    description: control.description || "",
                    x: control.x,
                    y: control.y,
                }
                : {
                    name: "",
                    upc: "",
                    type: "light",
                    description: "",
                    x: position_x,
                    y: position_y,
                }
        )
    }, [control, position_x, position_y, form])

    function getControlValue(type: ControlType): ControlValue {
        switch (type) {
            case "light":
                return { on: false, brightness: 100 }
            case "heating":
                return { temperature: 20 }
            case "lock":
                return { locked: true }
            case "audio":
                return { playlist: "", volume: 50 }
            default:
                throw new Error("Unknown control type: " + type)
        }
    }

    function onSubmit(values: z.infer<typeof formSchema>) {
        if (control) {
            const updatedControl: Control = {
                id: control.id,
                roomId: control.roomId,
                name: values.name,
                type: values.type,
                upc: values.upc,
                defaultValue: getControlValue(values.type),
                value: getControlValue(values.type),
                x: values.x,
                y: values.y,
                description: values.description,
            }

            updateControl(updatedControl)
            closeForm()
            return
        }

        const newControl: Control = {
            id: uuidv4(),
            roomId,
            name: values.name,
            type: values.type,
            upc: values.upc,
            defaultValue: getControlValue(values.type),
            value: getControlValue(values.type),
            x: values.x,
            y: values.y,
            description: values.description,
        }

        addControl(newControl)
        closeForm()
    }

    function removeControl() {
        if (!control) return
        deletedControl(control)
        closeConfig()
    }

    if (isPending) return <LoadingScreen />
    if (isError) return <p>Error has occurred: {error?.message}</p>

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6 max-w-3xl mx-auto py-10"
            >
                {/* Name */}
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Control name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Livingroom light" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* UPC + Type */}
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-6">
                        <FormField
                            control={form.control}
                            name="upc"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>UPC code</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. 012345678905" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="col-span-6">
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Control type</FormLabel>
                                    <FormControl>
                                        <NativeSelect
                                            value={field.value}
                                            onChange={(e) => field.onChange(e.target.value)}
                                            className="w-full"
                                        >
                                            <NativeSelectOption value="light">Light</NativeSelectOption>
                                            <NativeSelectOption value="heating">Heating</NativeSelectOption>
                                            <NativeSelectOption value="lock">Lock</NativeSelectOption>
                                            <NativeSelectOption value="audio">Audio</NativeSelectOption>
                                        </NativeSelect>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                {/* X + Y */}
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-6">
                        <FormField
                            control={form.control}
                            name="x"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>X (%)</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="col-span-6">
                        <FormField
                            control={form.control}
                            name="y"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Y (%)</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                {/* Description */}
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                <textarea
                    placeholder="Optional description"
                    {...field}
                    className="w-full px-4 py-2 rounded-md border border-gray-300/50 bg-background text-sm focus:border-primary focus:ring-1 focus:ring-primary resize-none h-24 placeholder-gray-400"
                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Buttons */}
                <div className="flex flex-wrap justify-end gap-3">
                    {!control && (
                        <Button
                            type="button"
                            variant="outline"
                            className="text-gray-500 hover:text-destructive hover:border-destructive"
                            onClick={closeForm}
                        >
                            Cancel
                        </Button>
                    )}
                    {control && (
                        <Button
                            type="button"
                            variant="outline"
                            className="text-gray-500 hover:text-destructive hover:border-destructive"
                            onClick={removeControl}
                        >
                            Remove Control
                        </Button>
                    )}
                    <Button type="submit">{control ? "Save Changes" : "Save Control"}</Button>
                </div>
            </form>
        </Form>
    )
}
