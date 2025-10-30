import {AppSideBar} from "@/components/sidebar/AppSideBar.tsx";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {AppHeader} from "@/components/sidebar/AppHeader.tsx";
import {Route, Routes, useNavigate} from "react-router";
import { useUser } from "@/context/UserContext";
import {HouseConfiguration} from "@/pages/house_configuration/HouseConfiguration.tsx";
import {useEffect} from "react";
import {ControlsPage} from "@/pages/controls/ControlsPage.tsx";
import {Toaster} from "sonner";
import { ScenesPage } from "./scenes/ScenesPage";
import {VoicePage} from "@/pages/voice/VoicePage.tsx";

const routes = {
    houseConfiguration: "house_configuration",
    controls: "controls",
    scenes: "scenes",
    voice: "voice",
}

interface DashboardProps{
    showTitle: string
    setTitle: (title: string) => void
}

export function Dashboard({showTitle, setTitle}: DashboardProps) {
    const { user } = useUser();
    const navigate = useNavigate();

    setTitle("Welcome To Domotica!")

    useEffect(() => {
        if (!user) {
            navigate("/", { replace: true });
        }
        }, [user, navigate]);



    if (!user) return null;

    return (
        <SidebarProvider>
            <AppSideBar houseConfigurationUrl={routes.houseConfiguration} controlsUrl={routes.controls} scenesUrl={routes.scenes} voiceUrl={routes.voice}/>
            <div className="w-full flex flex-col">
                <AppHeader title={showTitle}/>
                <main className="flex-1">
                    <Routes>
                        { user.role === 'admin' &&
                            <Route path={routes.houseConfiguration} element={<HouseConfiguration setTitle={setTitle}/>}/>
                        }
                        <Route path={routes.controls} element={<ControlsPage setTitle={setTitle}/>}/>
                        <Route path={routes.scenes} element={<ScenesPage/>}/>
                        <Route path={routes.voice} element={<VoicePage/>}/>
                    </Routes>
                </main>
            <Toaster/>
            </div>
        </SidebarProvider>

    );
}
