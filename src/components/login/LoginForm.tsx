import { Button } from "@/components/ui/button.tsx"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card.tsx"
import {useNavigate} from "react-router";
import { useUser } from "@/context/UserContext.tsx";

export function LoginForm(){

    const navigate = useNavigate();
    const { setUser } = useUser();

    const handleLogin = (role: "user" | "admin") => {
        setUser({
            name: role === "admin" ? "Admin" : "Gregory :D",
            role,
        });

        navigate("/dashboard");
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <Card className="w-[400px]">
                <CardHeader>
                    <CardTitle>Domotica Login</CardTitle>
                    <CardDescription>
                        Choose your role to access the dashboard
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <Button className="w-full" type="button" onClick={() => handleLogin("user")}>
                        Login as User
                    </Button>
                    <Button
                        className="w-full bg-[var(--destructive)]"
                        type="button"
                        onClick={() => handleLogin("admin")}
                    >
                        Login as Admin
                    </Button>
                    <p className="text-sm text-gray-500 text-center">
                        No password required for demo
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}