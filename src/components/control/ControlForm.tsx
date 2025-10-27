import {useForm} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import {z} from "zod"

import {Button} from "@/components/ui/button"
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage,} from "@/components/ui/form"
import {Input} from "@/components/ui/input"
import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select.tsx";
import {v4 as uuidv4} from 'uuid';

import type { Control, ControlType, ControlValue} from "@/model/Control.ts";
import {useAddControl} from "@/hooks/useControls.ts";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";

const formSchema = z.object({
    name: z.string().min(1),
    upc: z.string().min(1),
    type: z.enum(["light", "heating", "lock", "audio"]),
    description: z.string().optional()
})

interface ControlFormProps {
    closeForm: () => void,
    roomId: string,
    position_x: number,
    position_y: number,
}

export default function ControlForm({closeForm, roomId, position_x, position_y}: ControlFormProps) {
    const {addControl, isPending, isError, error} = useAddControl()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            upc: "",
            type: "light",
            description: "",
        },
    })

    function onSubmit(values: z.infer<typeof formSchema>) {
        const control: Control ={
            id: uuidv4(),
            roomId: roomId,
            name: values.name,
            type: values.type,
            upc: values.upc,
            defaultValue: getControlValue(values.type),
            value: getControlValue(values.type),
            x: position_x,
            y: position_y,
            description: values.description,
        }
        addControl(control)
        closeForm()
    }

    function getControlValue(type: ControlType): ControlValue {
        switch (type) {
            case "light": {
                return {
                    on: false,
                    brightness: 100
                }; }
            case "heating": {
                return {
                    temperature: 20
                }; }
            case "lock": {
                return {
                    locked: true
                }; }
            case "audio": {
                return {
                    playlist: "",
                    volume: 50
                }; }
            default:
                throw new Error("Unknown control type: " + type);
        }
    }

    if (isPending) return <LoadingScreen/>

    if (isError) return <p>Error has occured: {error?.message}</p>

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-3xl mx-auto py-10">

                {/* Control Name */}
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

                <div className="grid grid-cols-12 gap-4">
                    {/* UPC */}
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

                    {/* Native Select for Type */}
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

                {/* Description */}
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Input placeholder="Optional description" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="flex justify-end gap-3">
                    <Button
                        type="button"
                        variant="outline"
                        className="text-gray-500 hover:text-destructive hover:border-destructive"
                        onClick={closeForm}
                    >
                        Cancel
                    </Button>
                    <Button type="submit">Save Control</Button>
                </div>
            </form>
        </Form>
    )
}
