import React, { useState, useEffect } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  const formatTime = () => {
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const meridiem = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridiem}`;
  };
  function padZero(number){
    return(number < 10 ? "0":"")+number
  }

  return (
    <div className="flex justify-center items-center">
      <div className="outline md:outline-offset-[8px] border-black flex justify-center items-center w-[50%] h-[600px] mt-16">
        <span className="bg-[#AB886D] text-[#D6C0B3] font-mono font-bold text-[100px]">
          {formatTime()}
        </span>
      </div>
    </div>
  );
}

export default DigitalClock;
