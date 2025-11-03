import { ScrollArea } from "@radix-ui/react-scroll-area";
import { useTimeSlots } from "@/hooks/useTimeSlots.ts";
import { LoadingScreen } from "@/components/LoadingScreen.tsx";
import { TimeSlotCard } from "@/components/timeslot/TimeSlotCard.tsx";
import { AddTimeSlotCard } from "@/components/timeslot/AddTimeSlotCard.tsx";
import {useEffect, useState} from "react";
import { useUser } from "@/context/UserContext.tsx";
import {TimeSlotForm} from "@/components/timeslot/TimeSlotForm.tsx";
import {useScenes} from "@/hooks/useScenes.ts";

interface TimeSlotsPageProps {
    setTitle: (title: string) => void
}

export function TimeSlotsPage({setTitle} :TimeSlotsPageProps) {
    const { user } = useUser();
    const {scenes} = useScenes()
    const { timeSlots, isLoading, isError } = useTimeSlots();
    const [showAddTimeSlotForm, setShowAddTimeSlotForm] = useState(false);

    useEffect(() => {
        setTitle("Time slots")
    }, [setTitle])


    if (isLoading) return <LoadingScreen />;
    if (isError) return <p>Something went wrong :(</p>;

    return (
        <div className="w-full h-full p-6">
            <ScrollArea className="h-full w-full rounded-lg bg-[var(--card)] p-6">
                <div className="flex flex-col gap-6 overflow-x-auto py-2">
                    {timeSlots?.sort((slot1, slot2) => (slot1.start > slot2.start ? -1 : 1)).map((slot) => (
                        <TimeSlotCard key={slot.id} timeSlot={slot} />
                    ))}

                    {user?.role === "admin" && (
                        <AddTimeSlotCard setShowForm={setShowAddTimeSlotForm} />
                    )}
                </div>
            </ScrollArea>

            {showAddTimeSlotForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <TimeSlotForm scenes={scenes} closeForm={() => setShowAddTimeSlotForm(false)} />
                    </div>
                </div>
            )}
        </div>
    );
}
