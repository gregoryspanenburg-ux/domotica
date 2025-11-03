import { useEffect } from "react";
import {Brain, Clapperboard, House, Settings2} from "lucide-react"; // Lucide icons
import {DashboardCard} from "@/components/dashboard/DashboardCard.tsx";
import {useUser} from "@/context/UserContext.tsx";

interface DashBoardMainProps {
    setTitle: (title: string) => void;
}

export function DashboardMain({ setTitle }: DashBoardMainProps) {
    const user = useUser();
    useEffect(() => {
        setTitle("Welcome to Domotica!");
    }, [setTitle]);



    return (
        <div className="flex flex-col items-center justify-center py-16 px-6 space-y-12">
            <div className="text-center">
                <h1 className="text-5xl font-extrabold text-[var(--foreground)] mb-4">
                    Welcome to Domotica!
                </h1>
                <p className="text-[var(--muted-foreground)] text-lg">
                    Your smart home at a glance
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
                { user.user?.role === "admin" &&
                    <DashboardCard title="House Configuration" description="Design and customize your home's layout" route="/dashboard/house_configuration" icon={<House className="h-16 w-16 text-[var(--primary)]" />}/>
                }
                <DashboardCard title="Controls" description="Manage lights, locks, heating, and more" route="/dashboard/controls" icon={<Settings2 className="h-16 w-16 text-[var(--primary)]" />}/>
                <DashboardCard title="Scenes" description="Edit your house plan here" route="/dashboard/scenes" icon={<Clapperboard className="h-16 w-16 text-[var(--primary)]" />}/>
                { user.user?.role === "user" &&
                    <DashboardCard title="Voice Assistant" description="Edit your house plan here" route="/dashboard/voice" icon={<Brain className="h-16 w-16 text-[var(--primary)]" />}/>
                }

            </div>
        </div>
    );
}
