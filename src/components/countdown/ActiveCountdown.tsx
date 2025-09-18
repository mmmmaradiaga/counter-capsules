import { PauseIcon, PlayIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "../ui/button"
import { useState } from "react";

export const ActiveCountdown = ({ countdown }: { countdown: any }) => {
    const [isStarted, setIsStarted] = useState(false);

    const handleStart = () => {
        countdown.start();
        setIsStarted(true);
    }

    return (
        <div className="border p-4 rounded text-center">
            <div className="text-2xl font-mono">
                <span>{formatTime(countdown.hours)}</span>:<span>{formatTime(countdown.minutes)}</span>:<span>{formatTime(countdown.seconds)}</span>
            </div>
            <p>{countdown.isRunning ? 'Running' : 'Not running'}</p>
            <div className="flex gap-2 justify-center mt-2">
                {!isStarted 
                    ? <Button onClick={handleStart}><PlayIcon /> Play</Button>
                    : <Button onClick={countdown.resume}><PlayIcon /> Resume</Button>
                }
                <Button onClick={countdown.pause}><PauseIcon/> Pause</Button>
                {/* Arreglar después */}
                {/* <Button onClick={countdown.restart}><RotateCcwIcon/> Restart</Button> */}
            </div>
        </div >
    )
}

function formatTime(time: number): string {
    return time < 10 ? `0${time}` : `${time}`;
}