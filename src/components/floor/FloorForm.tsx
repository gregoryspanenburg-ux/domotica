import {
    useForm
} from "react-hook-form"
import {
    zodResolver
} from "@hookform/resolvers/zod"
import {
    z
} from "zod"

import {
    Button
} from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Input
} from "@/components/ui/input"
import type {Floor} from "@/model/Floor.ts";
import {useAddFloor} from "@/hooks/useFloors.ts";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";
import { v4 as uuidv4 } from 'uuid';

interface FloorFormProps {
    showForm: (value: boolean) => void
}

const formSchema = z.object({
    floorName: z.string().min(1),
    width: z.number().min(1).max(1000),
    height: z.number().min(1).max(1000),
    x_position: z.number().min(0),
    y_position: z.number().min(0),
    description: z.string().optional(),
})


export default function FloorForm({showForm}: FloorFormProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            floorName: "",
            width: 0,
            height: 0,
            x_position: 0,
            y_position: 0,
            description: "",
        },
    })
    const {addFloor, isPending, isError, error} = useAddFloor()

    function onSubmit(values: z.infer<typeof formSchema>) {
        const floorToAdd: Floor = {
            id: String(uuidv4()),
            name: values.floorName,
            width: values.width,
            height: values.height,
            x: values.x_position,
            y: values.y_position,
            description: values.description || "",
        }
        addFloor(floorToAdd)
        showForm(false)
    }

    if(isPending) return <LoadingScreen/>

    if(isError) return <p>Error has occured: {error?.message}</p>

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
            <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                        <FormField
                            control={form.control}
                            name="floorName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Floor name</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="e.g. Ground Floor"
                                            {...field}
                                            className="placeholder-gray-400"
                                        />
                                    </FormControl>
                                    <FormDescription className="text-xs text-gray-400">
                                        This is the display name of your floor
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-6">
                                <FormField
                                    control={form.control}
                                    name="width"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Width</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    placeholder="e.g. 5"
                                                    {...field}
                                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                                    className="placeholder-gray-400"
                                                />
                                            </FormControl>
                                            <FormDescription className="text-xs text-gray-400">
                                                Width of the floor in pixels
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="col-span-6">
                                <FormField
                                    control={form.control}
                                    name="height"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Length</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    placeholder="e.g. 10"
                                                    {...field}
                                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                                    className="placeholder-gray-400"
                                                />
                                            </FormControl>
                                            <FormDescription className="text-xs text-gray-400">
                                                Length of the floor in pixels
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-12 gap-4">
                            <div className="col-span-6">
                                <FormField
                                    control={form.control}
                                    name="x_position"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>X Position</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    placeholder="e.g. 0"
                                                    {...field}
                                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                                    className="placeholder-gray-400"
                                                />
                                            </FormControl>
                                            <FormDescription className="text-xs text-gray-400">
                                                X starting position relative to top-left
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="col-span-6">
                                <FormField
                                    control={form.control}
                                    name="y_position"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Y Position</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="number"
                                                    placeholder="e.g. 0"
                                                    {...field}
                                                    onChange={(e) => field.onChange(Number(e.target.value))}
                                                    className="placeholder-gray-400"
                                                />
                                            </FormControl>
                                            <FormDescription className="text-xs text-gray-400">
                                                Y starting position relative to top-left
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>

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

                        <div className="flex justify-end gap-3">
                            <Button
                                type="button"
                                variant="outline"
                                className="text-gray-500 hover:text-destructive hover:border-destructive"
                                onClick={() => showForm(false)}
                            >
                                Cancel
                            </Button>
                            <Button type="submit">Submit</Button>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    )


}
