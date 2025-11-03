import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { v4 as uuidv4 } from "uuid"
import { Button } from "@/components/ui/button.tsx"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form.tsx"
import { Input } from "@/components/ui/input.tsx"
import { toast } from "sonner"
import type { TimeSlot } from "@/model/TimeSlot.ts"
import type { Scene } from "@/model/Scene.ts"
import {useAddTimeSlot, useTimeSlots, useUpdateTimeSlot} from "@/hooks/useTimeSlots.ts"
import { useEffect } from "react"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select.tsx"

interface TimeSlotFormProps {
    closeForm: () => void
    timeSlot?: TimeSlot
    scenes: Scene[] | undefined
}

const timeSlotFormSchema = z.object({
    name: z.string().min(1, "Time slot name is required"),
    sceneId: z.string().min(1, "A scene must be selected"),
    start: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Start must be HH:MM"),
    end: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "End must be HH:MM"),
}).refine(
    (data) => data.end > data.start,
    {
        message: "End must be after start",
        path: ["end"],
    }
);

export type TimeSlotFormValues = z.infer<typeof timeSlotFormSchema>

export function TimeSlotForm({ closeForm, timeSlot, scenes }: TimeSlotFormProps) {
    const {timeSlots} = useTimeSlots()
    const { addTimeSlot } = useAddTimeSlot()
    const { updateTimeSlot } = useUpdateTimeSlot()

    const form = useForm<TimeSlotFormValues>({
        resolver: zodResolver(timeSlotFormSchema),
        defaultValues: {
            name: timeSlot?.name ?? "",
            sceneId: timeSlot?.sceneId ?? "",
            start: timeSlot?.start ?? "07:00",
            end: timeSlot?.end ?? "10:00",
        },
    })

    useEffect(() => {
        form.reset({
            name: timeSlot?.name ?? "",
            sceneId: timeSlot?.sceneId ?? "",
            start: timeSlot?.start ?? "07:00",
            end: timeSlot?.end ?? "10:00",
        })
    }, [timeSlot, form])

    function onSubmit(values: TimeSlotFormValues) {
        const timesOverlap = (startA: string, endA: string, startB: string, endB: string) => {
            const toMinutes = (t: string) => {
                const [h, m] = t.split(":").map(Number);
                return h * 60 + m;
            };
            const aStart = toMinutes(startA);
            const aEnd = toMinutes(endA);
            const bStart = toMinutes(startB);
            const bEnd = toMinutes(endB);

            return aStart < bEnd && bStart < aEnd;
        };

        const overlap = timeSlots?.some((slot) => {
            if (timeSlot && slot.id === timeSlot.id) return false;
            return timesOverlap(values.start, values.end, slot.start, slot.end);
        });

        if (overlap) {
            toast.error("Overlapping time slot detected", {
                description: "This time slot overlaps with another existing one.",
            });
            return;
        }

        if (timeSlot) {
            const updatedSlot: TimeSlot = {
                id: timeSlot.id,
                name: values.name,
                sceneId: values.sceneId,
                start: values.start,
                end: values.end,
            };

            updateTimeSlot(updatedSlot);
            toast.success("Time slot updated!", {
                description: `Time slot "${updatedSlot.name}" has been updated.`,
            });
        } else {
            const newSlot: TimeSlot = {
                id: uuidv4(),
                name: values.name,
                sceneId: values.sceneId,
                start: values.start,
                end: values.end,
            };

            addTimeSlot(newSlot);
            toast.success("Time slot added!", {
                description: `Time slot "${newSlot.name}" has been created.`,
            });
        }

        closeForm();
    }


    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Time Slot Name*</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. Morning Lights" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Scene selector */}
                <FormField
                    control={form.control}
                    name="sceneId"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Scene*</FormLabel>
                            <FormControl>
                                <NativeSelect
                                    {...field}
                                    value={field.value || ""}
                                    onChange={(e) => field.onChange(e.target.value)}
                                >
                                    <NativeSelectOption value="">Select a scene</NativeSelectOption>
                                    {scenes?.map((scene) => (
                                        <NativeSelectOption key={scene.id} value={scene.id}>
                                            {scene.name}
                                        </NativeSelectOption>
                                    ))}
                                </NativeSelect>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Start time */}
                <FormField
                    control={form.control}
                    name="start"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Start Time*</FormLabel>
                            <FormControl>
                                <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* End time */}
                <FormField
                    control={form.control}
                    name="end"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>End Time*</FormLabel>
                            <FormControl>
                                <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="flex justify-end gap-3">
                    <Button type="button" variant="outline" onClick={closeForm}>
                        Cancel
                    </Button>
                    <Button type="submit">{timeSlot ? "Save Changes" : "Add Time Slot"}</Button>
                </div>
            </form>
        </Form>
    )
}
