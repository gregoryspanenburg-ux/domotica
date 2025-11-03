import type { TimeSlot } from "@/model/TimeSlot.ts";
import { Button } from "@/components/ui/button.tsx";
import { useState } from "react";
import { TimeSlotForm } from "@/components/timeslot/TimeSlotForm.tsx";
import { useScenes } from "@/hooks/useScenes.ts";
import {useDeleteTimeSlot} from "@/hooks/useTimeSlots.ts";
import {toast} from "sonner";
import {useUser} from "@/context/UserContext.tsx";

interface TimeSlotCardProps {
    timeSlot: TimeSlot;
}

export function TimeSlotCard({ timeSlot }: TimeSlotCardProps) {
    const { scenes } = useScenes();
    const [showUpdateForm, setShowUpdateForm] = useState(false);
    const {deleteTimeSlot} = useDeleteTimeSlot();
    const {user} = useUser();


    return (
        <div className="min-w-[250px] bg-[var(--muted)] rounded-xl shadow-lg p-4 flex items-center justify-between
                        hover:shadow-xl transition-shadow duration-300 cursor-pointer">
            <div>
                <h3 className="text-lg font-semibold text-white">{timeSlot.name}</h3>
                <p className="text-sm text-gray-400 mt-1">
                    {timeSlot.start} - {timeSlot.end}
                </p>
            </div>

            {user?.role == 'admin' &&
                <div className="flex gap-2 mt-3">

                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setShowUpdateForm(true)}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                            toast.success("Timeslot deleted",{
                                description: `Timeslot ${timeSlot.name} has been deleted successfully!`
                            })
                            deleteTimeSlot(timeSlot)
                        }}
                    >
                        Delete
                    </Button>
                </div>
            }

            {showUpdateForm && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
                    <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-2xl w-full max-w-md space-y-6">
                        <TimeSlotForm
                            timeSlot={timeSlot}
                            scenes={scenes}
                            closeForm={() => setShowUpdateForm(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}