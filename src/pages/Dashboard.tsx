import {AppSideBar} from "@/components/sidebar/AppSideBar.tsx";
import {SidebarProvider} from "@/components/ui/sidebar.tsx";
import {AppHeader} from "@/components/sidebar/AppHeader.tsx";
import {Route, Routes, useNavigate} from "react-router";
import {useUser} from "@/context/UserContext";
import {HouseConfiguration} from "@/pages/house_configuration/HouseConfiguration.tsx";
import {useEffect} from "react";
import {ControlsPage} from "@/pages/controls/ControlsPage.tsx";
import {ScenesPage} from "./scenes/ScenesPage";
import {VoicePage} from "@/pages/voice/VoicePage.tsx";
import {TimeSlotsPage} from "@/pages/timeslots/TimeSlotsPage.tsx";
import {useSceneActivation} from "@/hooks/useSceneActivation.ts";
import {useTimeSlots} from "@/hooks/useTimeSlots.ts";
import {useScenes} from "@/hooks/useScenes.ts";
import type {TimeSlot} from "@/model/TimeSlot.ts";
import type {Scene} from "@/model/Scene.ts";
import {Toaster} from "sonner";
import {DashboardMain} from "@/components/dashboard/DashboardMain.tsx";

const routes = {
    houseConfiguration: "house_configuration",
    controls: "controls",
    scenes: "scenes",
    voice: "voice",
    timeslots: "timeslots"
}

interface DashboardProps {
    showTitle: string
    setTitle: (title: string) => void
}

async function checkAndApplyTimeSlots(
    timeSlots: TimeSlot[] | undefined,
    scenes: Scene[] | undefined,
    activateScene: (scene: Scene) => void,
    deactivateScene: (scene: Scene) => void
) {
    if (!timeSlots || !scenes) return;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const timeSlotToActivate = timeSlots.find(slot => {
        const [startH, startM] = slot.start.split(":").map(Number);
        const startMinutes = startH * 60 + startM;
        return startMinutes === currentMinutes || (startMinutes >= (currentMinutes-1) && currentMinutes <= (currentMinutes+1));
    });


    const timeSlotToDeactivate = timeSlots.find(slot => {
        const [startH, startM] = slot.end.split(":").map(Number);
        const startMinutes = startH * 60 + startM;
        return startMinutes === currentMinutes || (startMinutes >= (currentMinutes-1) && currentMinutes <= (currentMinutes+1));
    });

    if (timeSlotToActivate) {
        const sceneToActivate = scenes.find(s => s.id === timeSlotToActivate.sceneId);
        if (sceneToActivate && !sceneToActivate.isActive) {
            console.log("Activating scene from timeslot:", sceneToActivate.name);
            activateScene(sceneToActivate);
        }
    } else{
        if(timeSlotToDeactivate){
            const sceneToDeActivate = scenes.find(s => s.id === timeSlotToDeactivate.sceneId);
            if (sceneToDeActivate && sceneToDeActivate.isActive) {
                console.log("Deactivating scene from timeslot:", sceneToDeActivate.name);
                deactivateScene(sceneToDeActivate);
            }
        }
    }


}


export function Dashboard({showTitle, setTitle}: DashboardProps) {
    const {user} = useUser();
    const navigate = useNavigate();
    const {activateScene, deactivateScene} = useSceneActivation();
    const {timeSlots} = useTimeSlots();
    const {scenes} = useScenes();

    useEffect(() => {
        const interval = setInterval(() => {
            console.log("Checken timeslots")
            checkAndApplyTimeSlots(
                timeSlots,
                scenes,
                activateScene,
                deactivateScene
            );
        }, 60_000);

        return () => clearInterval(interval);
    }, [activateScene, deactivateScene, scenes, timeSlots]);


    useEffect(() => {
        if (!user) {
            navigate("/", {replace: true});
        }
    }, [user, navigate]);


    if (!user) return null;

    return (
        <SidebarProvider>
            <AppSideBar houseConfigurationUrl={routes.houseConfiguration} controlsUrl={routes.controls}
                        scenesUrl={routes.scenes} voiceUrl={routes.voice} timeslotsUrl={routes.timeslots}/>
            <div className="w-full flex flex-col">
                <AppHeader title={showTitle}/>
                <main className="flex-1">
                    <Routes>
                        {user.role === 'admin' &&
                            <Route path={routes.houseConfiguration}
                                   element={<HouseConfiguration setTitle={setTitle}/>}/>
                        }
                        <Route path={routes.controls} element={<ControlsPage setTitle={setTitle}/>}/>
                        <Route path={routes.scenes} element={<ScenesPage setTitle={setTitle}/>}/>
                        <Route path={routes.voice} element={<VoicePage setTitle={setTitle}/>}/>
                        <Route path={routes.timeslots} element={<TimeSlotsPage setTitle={setTitle}/>}/>
                        <Route path="/" element={<DashboardMain setTitle={setTitle}/>} />
                    </Routes>
                </main>
                <Toaster/>
            </div>
        </SidebarProvider>

    );
}
