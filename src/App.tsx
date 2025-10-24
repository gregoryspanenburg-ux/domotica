import Login from "@/pages/Login.tsx";
import {ThemeProvider} from "@/components/Theme-provider.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {Dashboard} from "@/pages/Dashboard.tsx";
import {UserProvider} from "@/context/UserContext.tsx";
import axios from "axios";
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";

axios.defaults.baseURL = "http://localhost:3001";
const queryClient = new QueryClient();

function App() {
    return (
        <ThemeProvider defaultTheme="light" storageKey="vite-uit-theme">
            <UserProvider>
                <QueryClientProvider client={queryClient}>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/dashboard/*" element={<Dashboard/>} />
                            <Route path="/login" element={<Login/>} />
                            <Route path="/" element={<Navigate to={"/login"} />} />
                        </Routes>
                    </BrowserRouter>
                </QueryClientProvider>
            </UserProvider>
        </ThemeProvider>
    )
}

export default App