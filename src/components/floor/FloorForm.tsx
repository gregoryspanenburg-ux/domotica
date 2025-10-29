import {useForm} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import {z} from "zod"

import {Button} from "@/components/ui/button"
import {Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage,} from "@/components/ui/form"
import {Input} from "@/components/ui/input"
import type {Floor} from "@/model/Floor.ts";
import {useAddFloor} from "@/hooks/useFloors.ts";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";
import {v4 as uuidv4} from 'uuid';
import type {Room} from "@/model/Room.ts";
import { toast } from "sonner"

interface FloorFormProps {
    showForm: (value: boolean) => void
}

const formSchema = z.object({
    floorName: z.string()
        .min(1, "HouseConfiguration name is required"),
    width: z.number()
        .min(1, "Width must be at least 1 meter")
        .max(15, "Width cannot exceed 15 meters"),
    height: z.number()
        .min(1, "Length must be at least 1 meter")
        .max(10, "Length cannot exceed 10 meters"),
    x_position: z.number()
        .min(0, "X position cannot be negative")
        .max(8, "X position cannot be higher than 8 meter"),
    y_position: z.number()
        .min(0, "Y position cannot be negative")
        .max(8, "Y position cannot be higher than 8 meter"),
    description: z.string()
        .max(500, "Description cannot exceed 500 characters")
        .optional(),
});


export default function FloorForm({showForm}: FloorFormProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            floorName: "",
            width: 1,
            height: 1,
            x_position: 0,
            y_position: 0,
            description: "",
        }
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
            rooms: new Array<Room>()
        }
        addFloor(floorToAdd)
        showForm(false)
        toast.success("Floor added!",{
            description: `Floor ${floorToAdd.name} has been created successfully!`
        })
    }

    if (isPending) return <LoadingScreen/>

    if (isError) return <p>Error has occured: {error?.message}</p>

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                <FormField
                    control={form.control}
                    name="floorName"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>HouseConfiguration name</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="e.g. Ground HouseConfiguration"
                                    {...field}
                                    className="placeholder-gray-400"
                                />
                            </FormControl>
                            <FormDescription className="text-xs text-gray-400">
                                This is the display name of your floor
                            </FormDescription>
                            <FormMessage/>
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-6">
                        <FormField
                            control={form.control}
                            name="width"
                            render={({field}) => (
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
                                        Width of the floor in meters
                                    </FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="col-span-6">
                        <FormField
                            control={form.control}
                            name="height"
                            render={({field}) => (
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
                                        Length of the floor in meters
                                    </FormDescription>
                                    <FormMessage/>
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
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>X Position</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            placeholder="e.g. 0,75"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                            className="placeholder-gray-400"
                                        />
                                    </FormControl>
                                    <FormDescription className="text-xs text-gray-400">
                                        Distance from left wall of the room (in meters)
                                    </FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="col-span-6">
                        <FormField
                            control={form.control}
                            name="y_position"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Y Position</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            placeholder="e.g. 0,25"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                            className="placeholder-gray-400"
                                        />
                                    </FormControl>
                                    <FormDescription className="text-xs text-gray-400">
                                        Distance from top wall of the room (in meters)
                                    </FormDescription>
                                    <FormMessage/>
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <FormField
                    control={form.control}
                    name="description"
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                  <textarea
                      placeholder="Optional description"
                      {...field}
                      className="w-full px-4 py-2 rounded-md border border-gray-300/50 bg-background text-sm focus:border-primary focus:ring-1 focus:ring-primary resize-none h-24 placeholder-gray-400"
                  />
                            </FormControl>
                            <FormMessage/>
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
                    <Button type="submit">Save Floor</Button>
                </div>
            </form>
        </Form>
    )
}
