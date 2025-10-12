import {useTheme} from "@/components/Theme-provider.tsx";
import {Switch} from "@/components/ui/switch";

export function DarkModeToggle() {
    const {theme, setTheme} = useTheme();

    return (
        <div className="flex items-center justify-between p-2">
          <span className="text-sm font-medium">Dark mode</span>
            <Switch
                checked={theme === "dark"}
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
            />
        </div>
    );
}
