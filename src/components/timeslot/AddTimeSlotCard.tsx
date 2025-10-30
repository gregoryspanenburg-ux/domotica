import { PlusCircle } from "lucide-react";

interface AddTimeSlotCardProps {
    setShowForm: (value: boolean) => void;
}

export function AddTimeSlotCard({ setShowForm }: AddTimeSlotCardProps) {
    return (
        <div
            onClick={() => setShowForm(true)}
            className="min-w-[250px] flex items-center justify-center rounded-xl border-2 border-dashed
                       border-gray-500 text-gray-500 cursor-pointer hover:border-primary hover:text-primary
                       transition-colors duration-300 h-[120px]"
        >
            <div className="flex flex-col items-center gap-2">
                <PlusCircle className="w-6 h-6" />
                <span>Add TimeSlot</span>
            </div>
        </div>
    );
}
