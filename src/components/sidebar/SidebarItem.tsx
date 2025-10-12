import {SidebarMenuButton, SidebarMenuItem} from "@/components/ui/sidebar.tsx";
import {useNavigate} from "react-router";
import type {ReactElement} from "react";

interface SidebarItemProps {
    title: string;
    navigateTo: string,
    icon: ReactElement
}

export function SidebarItem({ title, navigateTo, icon }: SidebarItemProps) {
    const navigate = useNavigate();

    return (
        <SidebarMenuItem>
            <SidebarMenuButton asChild>
                <button
                    type="button"
                    className="flex items-center gap-2"
                    onClick={() => navigate(navigateTo)}
                >
                    {icon}
                    <span>{title}</span>
                </button>
            </SidebarMenuButton>
        </SidebarMenuItem>
    );
}