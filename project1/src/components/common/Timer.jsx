import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Timer({ targetDate, className }) {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const boxes = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div
      className={cn(
        "flex items-center gap-2 p-2 rounded-xl shadow-even-md bg-white",
        className
      )}
    >
      {boxes.map((box, index) => (
        <div key={box.label} className="flex items-center w-full">
          <div className="flex flex-col items-center justify-center bg-green-50 rounded-lg w-full px-2 py-2">
            <span className="text-xl font-bold text-green-600">
              {String(box.value).padStart(2, "0")}
            </span>
            <span className="text-sm font-medium text-green-600">
              {box.label}
            </span>
          </div>
          {index < boxes.length - 1 && (
            <span className="text-green-600 text-xl font-bold ml-1">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
