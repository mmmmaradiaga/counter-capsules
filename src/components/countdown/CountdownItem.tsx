import { useTimer } from "react-timer-hook";
import { ActiveCountdown } from "./ActiveCountdown"
import { QueueCountdown } from "./QueueCountdown";

export function Countdown({duration = 300, variant="active"}) {
    const expirayTimestamp = Date.now() + duration * 1000;

    const countdown = useTimer(
        {expiryTimestamp: new Date(expirayTimestamp),
            autoStart: false,
            onExpire: () => alert("Tiempo terminado"),
        }
    )

    switch (variant) {
        case "active":
            return <ActiveCountdown countdown={countdown}/>
        case "queued":
            return <QueueCountdown/>
        default:
            return null;
    }
}