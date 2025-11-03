import {useNavigate} from "react-router";
import type {ReactElement} from "react";

interface DashboardCardProps {
    title: string;
    description: string;
    route: string;
    icon: ReactElement;
}

export function DashboardCard({title, description, route, icon}: DashboardCardProps) {
    const navigate = useNavigate();

    return(
        <div
            key={title}
            onClick={() => navigate(route)}
            className={`flex flex-col items-center justify-center rounded-xl p-8 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer bg-[var(--card)]`}
        >
            <div className="mb-6">{icon}</div>

            <h2 className="text-2xl font-semibold text-[var(--foreground)] mb-2 text-center">
                {title}
            </h2>

            <p className="text-[var(--muted-foreground)] text-center text-sm">
                {description}
            </p>
        </div>
    )
}