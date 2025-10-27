import {AppSideBar} from "@/components/sidebar/AppSideBar.tsx";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {AppHeader} from "@/components/sidebar/AppHeader.tsx";
import {Route, Routes, useNavigate} from "react-router";
import { useUser } from "@/context/UserContext";
import {HouseConfiguration} from "@/pages/house_configuration/HouseConfiguration.tsx";
import {useEffect} from "react";

const routes = {
    houseConfiguration: "house_configuration",
    controls: "controls",
    scenes: "scenes",
}

export function Dashboard() {
    const { user } = useUser();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate("/", { replace: true });
        }
    }, [user, navigate]);

    if (!user) return null;

    return (
        <SidebarProvider>
            <AppSideBar houseConfigurationUrl={routes.houseConfiguration} controlsUrl={routes.controls} scenesUrl={routes.scenes} />
            <div className="w-full flex flex-col">
                <AppHeader title={`Welcome ${user?.name}`}/>
                <main className="flex-1">
                    <Routes>
                        <Route path={routes.houseConfiguration} element={<HouseConfiguration/>}/>
                        <Route path={routes.controls} element={<h1>CONTROLS</h1>}/>
                        <Route path={routes.scenes} element={<h1>SCENES</h1>}/>
                    </Routes>
                </main>

            </div>
        </SidebarProvider>

    );
}
