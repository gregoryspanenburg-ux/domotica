import Login from "@/pages/Login.tsx";
import {ThemeProvider} from "@/components/Theme-provider.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {Dashboard} from "@/pages/Dashboard.tsx";

function App() {
    return (
        <ThemeProvider defaultTheme="light" storageKey="vite-uit-theme">
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login/>} />
                    <Route path="/admin/*" element={<Dashboard isAdmin={true}/>} />
                    <Route path="/user/*" element={<Dashboard isAdmin={false}/>} />

                    <Route path="/" element={<Navigate to={"/login"} />} />
                </Routes>
            </BrowserRouter>


        </ThemeProvider>
    )
}

export default App