import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { v4 as uuidv4 } from "uuid"
import type { Room } from "@/model/Room.ts"
import type {Floor} from "@/model/Floor.ts";
import {useUpdateFloor} from "@/hooks/useFloors.ts";
import {LoadingScreen} from "@/components/LoadingScreen.tsx";
import {useEffect} from "react";
import {useDeleteControlByRoomId} from "@/hooks/useControls.ts";
import { toast } from "sonner"

interface RoomFormProps {
    showForm: (value: boolean) => void
    setSelectedRoom: (value: string) => void
    floor: Floor | undefined
    room: Room | undefined
}

const formSchema = z.object({
    roomName: z.string().min(1, "Room name is required"),
    width: z.number().min(1, "Width must be at least 1 meter").max(10, "Width cannot exceed 10 meters"),
    height: z.number().min(1, "Length must be at least 1 meter").max(10, "Length cannot exceed 10 meters"),
    x_position: z.number().min(0, "X position cannot be negative").max(15, "X position cannot exceed 15 meter"),
    y_position: z.number().min(0, "Y position cannot be negative").max(10, "Y position cannot exceed 10 meter"),
    description: z.string().max(500, "Description cannot exceed 500 characters").optional(),
})

export default function RoomForm({ showForm , setSelectedRoom,floor, room}: RoomFormProps) {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            roomName: room ? room.name : "",
            width: room ? room.width : 1,
            height: room ? room.height : 1,
            x_position: room ? room.x : 0,
            y_position: room ? room.y : 0,
            description: room ? room.description : "",
        },
    })

    useEffect(() => {
        form.reset(room  ? {
            roomName: room.name,
            width: room.width,
            height: room.height,
            x_position: room.x,
            y_position: room.y,
            description: room.description || "",
        } : {
            roomName: "",
            width: 0,
            height: 0,
            x_position: 0,
            y_position: 0,
            description: "",
        });
    }, [room, form]);

     const { updateFloor, isPending, isError, error } = useUpdateFloor()

    const {deletedControl} = useDeleteControlByRoomId()


    function onSubmit(values: z.infer<typeof formSchema>) {
        if(!floor) return;

        const roomToAdd: Room = {
            id: room ? room.id : uuidv4(),
            name: values.roomName,
            width: values.width,
            height: values.height,
            x: values.x_position,
            y: values.y_position,
            description: values.description || "",
        }

        setSelectedRoom(roomToAdd.id)

        const updatedRooms = room ?
            floor.rooms.map(r => r.id === room.id ? roomToAdd : r) :
            [...floor.rooms, roomToAdd]

        const updatedFloor = { ...floor, rooms: updatedRooms }

        updateFloor(updatedFloor!)

        toast.success("Rooms of floor updated!", {
            description: `Rooms of floor ${updatedFloor.name} have been updated successfully.`,
        })

        showForm(false)
    }

    function removeRoom() {
        if (!floor || !room) return;

        deletedControl(room.id)

        const updatedRooms = floor.rooms.filter(r => r.id !== room.id);
        const updatedFloor: Floor = { ...floor, rooms: updatedRooms };

        updateFloor(updatedFloor);

        toast.success("Room deleted!", {
            description: `Room ${room.name} has been deleted successfully.`,
        })
        showForm(false);
    }

    if (isPending) return <LoadingScreen />
    if (isError) return <p>Error: {error?.message}</p>

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                <FormField
                    control={form.control}
                    name="roomName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Room Name*</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Living Room" {...field} className="placeholder-gray-400" />
                            </FormControl>
                            <FormDescription className="text-xs text-gray-400">
                                The display name of your room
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
                                    <FormLabel>Width*</FormLabel>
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
                                        Width of the room in meters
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
                                    <FormLabel>Length*</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            placeholder="e.g. 8"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                            className="placeholder-gray-400"
                                        />
                                    </FormControl>
                                    <FormDescription className="text-xs text-gray-400">
                                        Length of the room in meters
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
                                    <FormLabel>X Position*</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            placeholder="e.g. 0.5"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                            className="placeholder-gray-400"
                                        />
                                    </FormControl>
                                    <FormDescription className="text-xs text-gray-400">
                                        Horizontal position (meters from left wall)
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
                                    <FormLabel>Y Position*</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            placeholder="e.g. 0.3"
                                            {...field}
                                            onChange={(e) => field.onChange(Number(e.target.value))}
                                            className="placeholder-gray-400"
                                        />
                                    </FormControl>
                                    <FormDescription className="text-xs text-gray-400">
                                        Vertical position (meters from top wall)
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                {/* DESCRIPTION */}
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
                    { !room &&
                        <Button
                            type="button"
                            variant="outline"
                            className="text-gray-500 hover:text-destructive hover:border-destructive"
                            onClick={() => showForm(false)}
                        >
                            Cancel
                        </Button>
                    }
                    { room &&
                        <Button
                            type="button"
                            variant="outline"
                            className="text-gray-500 hover:text-destructive hover:border-destructive"
                            onClick={() => removeRoom()}
                        >
                            Remove Room
                        </Button>
                    }

                    <Button type="submit">Save Room</Button>
                </div>
            </form>
        </Form>
    )
}
