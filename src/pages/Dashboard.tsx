import {AppSideBar} from "@/components/sidebar/AppSideBar.tsx";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {AppHeader} from "@/components/sidebar/AppHeader.tsx";
import {Route, Routes} from "react-router";

interface dashboardProps{
    isAdmin: boolean;
}

const routes = {
    floor: "floors",
    rooms: "rooms",
    controls: "controls",
    scenes: "scenes",
}

export function Dashboard({isAdmin}: dashboardProps) {

    const prefix = isAdmin ? "/admin/" : "/user/";

    return (
        <SidebarProvider>
            <AppSideBar floorUrl={prefix + routes.floor} roomsUrl={prefix + routes.rooms} controlsUrl={prefix + routes.controls} scenesUrl={prefix + routes.scenes} />
            <div className="w-full flex flex-col">
                <AppHeader title="Domotica - Admin"/>
                <main className="flex-1">
                    <Routes>
                        <Route path={routes.floor} element={<h1>FLOORS</h1>}/>
                        <Route path={routes.rooms} element={<h1>ROOMS</h1>}/>
                        <Route path={routes.controls} element={<h1>CONTROLS</h1>}/>
                        <Route path={routes.scenes} element={<h1>SCENES</h1>}/>
                    </Routes>
                </main>

            </div>
        </SidebarProvider>

    );
}
