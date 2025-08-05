"use client";

import { useDevMode } from "@/context/dev-mode-provider";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function DevModeToggle() {
    const { isDevMode, toggleDevMode } = useDevMode();

    return (
        <div className="flex items-center space-x-2">
            <Switch
                id="dev-mode"
                checked={isDevMode}
                onCheckedChange={toggleDevMode}
                aria-label="Developer Mode"
            />
            <Label htmlFor="dev-mode" className="text-sm text-foreground/70">
                Dev Mode
            </Label>
        </div>
    );
}
