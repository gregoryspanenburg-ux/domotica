import {useSidebar} from "@/components/ui/sidebar.tsx";
import {TextAlignStart} from "lucide-react";
import { LiveClock } from "./LiveClock.tsx";

interface AppHeaderProps{
    title: string
}

export function AppHeader({title}: AppHeaderProps){

    const { toggleSidebar } = useSidebar();

    return(
            <header className="h-[8%] bg-[var(--card)] flex items-center justify-between p-3 border-b-1">
                <div className="flex">
                    <TextAlignStart className="cursor-pointer" onClick={toggleSidebar}/>
                    <span className="ml-4 font-semibold text-lg">{title}</span>
                </div>
                <LiveClock/>
            </header>
    )
}