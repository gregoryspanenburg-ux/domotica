import Login from "@/pages/Login.tsx";
import {ThemeProvider} from "@/components/Theme-provider.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {Dashboard} from "@/pages/Dashboard.tsx";
import {UserProvider} from "@/context/UserContext.tsx";

function App() {
    return (
        <ThemeProvider defaultTheme="light" storageKey="vite-uit-theme">
            <UserProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/dashboard/*" element={<Dashboard/>} />
                        <Route path="/login" element={<Login/>} />
                        <Route path="/" element={<Navigate to={"/login"} />} />
                    </Routes>
                </BrowserRouter>
            </UserProvider>
        </ThemeProvider>
    )
}

export default App