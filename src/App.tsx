import Login from "@/pages/Login.tsx";
import {ThemeProvider} from "@/components/Theme-provider.tsx";
import {BrowserRouter, Navigate, Route, Routes} from "react-router";
import {Dashboard} from "@/pages/Dashboard.tsx";
import {UserProvider} from "@/context/UserContext.tsx";
import axios from "axios";
import {QueryClientProvider, QueryClient} from "@tanstack/react-query";
import { useState} from "react";

axios.defaults.baseURL = "http://localhost:3001";
const queryClient = new QueryClient();

// This code is only for TypeScript
declare global {
    interface Window {
        __TANSTACK_QUERY_CLIENT__:
            import("@tanstack/query-core").QueryClient;
    }
}

// This code is for all users
window.__TANSTACK_QUERY_CLIENT__ = queryClient;

function App() {

    const [showTitle, setTitle] = useState("Welcome To Domotica!");

    return (
        <ThemeProvider defaultTheme="light" storageKey="vite-uit-theme">
            <UserProvider>
                <QueryClientProvider client={queryClient}>
                    <BrowserRouter>
                        <Routes>
                            <Route path="/dashboard/*" element={<Dashboard showTitle={showTitle} setTitle={setTitle}/>} />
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