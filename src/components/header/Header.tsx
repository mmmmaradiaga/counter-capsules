import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { TimerIcon } from "lucide-react"
import { ModeToggle } from "@/providers/theme-provider/ModeToggle"
import { HEADER_TITLE } from "./HeaderConstants"

export const Header = () => {
    return (
        <header className="border-b flex items-center justify-between p-4">
            <div className="flex items-center gap-2">
            <Button variant='ghost'><TimerIcon className="text-[var(--primary)]"/></Button>
            <Label className="text-lg font-bold">{HEADER_TITLE}</Label>
            </div>
            <ModeToggle/>
            
        </header>
    )
}
