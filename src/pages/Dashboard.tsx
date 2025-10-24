import {AppSideBar} from "@/components/sidebar/AppSideBar.tsx";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {AppHeader} from "@/components/sidebar/AppHeader.tsx";
import {Route, Routes} from "react-router";
import { useUser } from "@/context/UserContext";
import {Floor} from "@/pages/Floor.tsx";

const routes = {
    floor: "floors",
    rooms: "rooms",
    controls: "controls",
    scenes: "scenes",
}

export function Dashboard() {
    const { user } = useUser();

    if(!user){
        // todo: create nice error page
        return <p>No User logged in</p>
    }

    return (
        <SidebarProvider>
            <AppSideBar floorUrl={routes.floor} roomsUrl={routes.rooms} controlsUrl={routes.controls} scenesUrl={routes.scenes} />
            <div className="w-full flex flex-col">
                <AppHeader title={`Welcome ${user.name}`}/>
                <main className="flex-1">
                    <Routes>
                        <Route path={routes.floor} element={<Floor/>}/>
                        <Route path={routes.rooms} element={<h1>ROOMS</h1>}/>
                        <Route path={routes.controls} element={<h1>CONTROLS</h1>}/>
                        <Route path={routes.scenes} element={<h1>SCENES</h1>}/>
                    </Routes>
                </main>

            </div>
        </SidebarProvider>

    );
}
