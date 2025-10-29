import {useControls} from "@/hooks/useControls"
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx";
import { ControlDashboard } from "@/components/control/ControlDashboard";
import {ControlMap} from "@/components/control/ControlMap.tsx";


interface ControlsPageProps {
    setTitle: (title: string) => void
}

export function ControlsPage({setTitle}: ControlsPageProps) {
    const {controls} = useControls()

    setTitle("Controls")

    return (
        <Tabs defaultValue="dashboard" className="p-4">
            <TabsList >
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="map">Map</TabsTrigger>
            </TabsList>
            <TabsContent value="dashboard">
                <ControlDashboard controls={controls!}/>
            </TabsContent>
            <TabsContent value="map">
                <ControlMap/>
            </TabsContent>
        </Tabs>
    )
}
