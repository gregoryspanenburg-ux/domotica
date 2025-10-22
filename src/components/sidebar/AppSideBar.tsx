import {
    Sidebar,
    SidebarContent, SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel, SidebarHeader,
    SidebarMenu, SidebarMenuButton, SidebarMenuItem
} from "@/components/ui/sidebar.tsx";
import {SidebarItem} from "@/components/sidebar/SidebarItem.tsx";
import {Clapperboard, DoorClosed, House, HouseWifi, LogOut, Settings2} from "lucide-react";
import {useNavigate} from "react-router";
import {DarkModeToggle} from "@/components/sidebar/DarkModeToggle.tsx";

interface AppSideBarProps{
    floorUrl: string,
    roomsUrl: string,
    controlsUrl: string,
    scenesUrl: string
}

export function AppSideBar({floorUrl, roomsUrl, controlsUrl, scenesUrl}: AppSideBarProps){
    const navigate = useNavigate();

    return (
        <Sidebar>
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <a href="/dashboard">
                                <HouseWifi />
                                <span className="text-base font-semibold">Domotica</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>House Overview</SidebarGroupLabel>
                    <SidebarContent>
                        <SidebarMenu>
                            <SidebarItem title="Floors" navigateTo={`/dashboard/${floorUrl}`} icon={<House />}/>
                            <SidebarItem title="Rooms" navigateTo={`/dashboard/${roomsUrl}`} icon={<DoorClosed />}/>
                            <SidebarItem title="Controls" navigateTo={`/dashboard/${controlsUrl}`} icon={<Settings2 />}/>
                            <SidebarItem title="Scenes" navigateTo={`/dashboard/${scenesUrl}`} icon={<Clapperboard />}/>
                        </SidebarMenu>
                    </SidebarContent>
                </SidebarGroup>
                <SidebarGroup>
                    <SidebarGroupLabel>Utility</SidebarGroupLabel>
                    <SidebarContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <DarkModeToggle/>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild>
                            <a href="#" onClick={() => navigate("/login")}>
                                <LogOut />
                                <span>Go back to login screen</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    );
}