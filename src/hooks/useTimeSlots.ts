import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteTimeSlot, getAllTimeSlots, getTimeSlotById, postTimeSlot, putTimeSlot } from "@/services/domoticaService.ts";
import type { TimeSlot } from "@/model/TimeSlot.ts";

export function useTimeSlots() {
    const { isLoading, isError, data: timeSlots } = useQuery({
        queryKey: ["timeSlots"],
        queryFn: () => getAllTimeSlots()
    });

    return { isLoading, isError, timeSlots };
}

export function useTimeSlot(timeSlotId: string) {
    const { isLoading, isError, data: timeSlot } = useQuery({
        queryKey: ["timeSlots", timeSlotId],
        queryFn: () => getTimeSlotById(timeSlotId)
    });

    return { isLoading, isError, timeSlot };
}

export function useAddTimeSlot() {
    const queryClient = useQueryClient();

    const { mutate: addTimeSlot, isPending, isError, error } = useMutation({
        mutationFn: (timeSlot: TimeSlot) => postTimeSlot(timeSlot),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["timeSlots"] });
        }
    });

    return { addTimeSlot, isPending, isError, error };
}

export function useUpdateTimeSlot() {
    const queryClient = useQueryClient();

    const { mutate: updateTimeSlot, isPending, isError, error } = useMutation({
        mutationFn: (timeSlot: TimeSlot) => putTimeSlot(timeSlot),
        onSuccess: async (timeSlot: TimeSlot) => {
            await queryClient.invalidateQueries({ queryKey: ["timeSlots"] });
            await queryClient.invalidateQueries({ queryKey: ["timeSlots", timeSlot.id] });
        }
    });

    return { updateTimeSlot, isPending, isError, error };
}

export function useDeleteTimeSlot() {
    const queryClient = useQueryClient();

    const { mutate: deleteTimeSlotMutate, isPending, isError, error } = useMutation({
        mutationFn: (timeSlot: TimeSlot) => deleteTimeSlot(timeSlot),
        onSuccess: async (timeSlot: TimeSlot) => {
            await queryClient.invalidateQueries({ queryKey: ["timeSlots"] });
            await queryClient.invalidateQueries({ queryKey: ["timeSlots", timeSlot.id] });
        }
    });

    return { deleteTimeSlot: deleteTimeSlotMutate, isPending, isError, error };
}
