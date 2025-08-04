"use client";
import { useState } from "react";
import { MdOutlineSpeed } from "react-icons/md";
import { FaPowerOff } from "react-icons/fa";
import { GiCircularSawblade } from "react-icons/gi";

export default function Home() {
  const [speed, setSpeed] = useState(4);
  const [isLocked, setIsLocked] = useState(false);
  const [hornActive, setHornActive] = useState(true);

  return (
    <div className="w-screen h-screen bg-[#181c23] flex flex-col overflow-hidden text-white">
      {/* Top Bar */}
      <header className="w-full flex items-center justify-between px-6 py-3 bg-[#10151b] flex-shrink-0">
        <div className="flex items-center gap-3">
          <img
            src="https://img.icons8.com/color/48/000000/bot.png"
            width={32}
            height={32}
            alt="robot icon"
          />
          <div>
            <div className="text-lg font-semibold leading-5 text-white">
              LawnMower
            </div>
            <div className="text-xs text-gray-400">192.168.4.1</div>
          </div>
        </div>
        <div className="flex gap-3"></div>
      </header>

      {/* Controls */}
      <main className="flex-1 grid grid-cols-7 w-full items-center justify-items-center bg-[#181c23]">
        {/* Left Controls */}
        <div className="col-span-2 flex flex-col gap-12 items-center justify-center w-full h-full">
          <button className="bg-[#232b38] hover:bg-[#334155] active:bg-[#313946] rounded-lg w-[130px] h-[120px] flex items-center justify-center text-5xl shadow transition">
            &#8593;
          </button>
          <button className="bg-[#232b38] hover:bg-[#334155] active:bg-[#313946] rounded-lg w-[130px] h-[120px] flex items-center justify-center text-5xl shadow transition">
            &#8595;
          </button>
        </div>
        {/* Center Controls */}
        <div className="col-span-3 flex flex-col items-center w-full gap-8">
          {/* Speed Control */}
          <div className="w-full flex flex-col items-center mt-8">
            <div className="flex items-center gap-3 w-full justify-center">
              <span className="text-[#60a5fa] text-2xl">
                <MdOutlineSpeed />
              </span>
              <input
                type="range"
                min={1}
                max={10}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="accent-[#60a5fa] w-60 h-2"
              />
              <span className="ml-2 text-[#60a5fa] text-lg font-bold w-8 text-center">
                {speed}
              </span>
            </div>
          </div>
          {/* Horn + Lock */}
          <div className="flex items-center gap-4 mb-4">
            <button
              className={`rounded bg-[#232b38] hover:bg-[#334155] w-16 h-16 flex items-center justify-center text-3xl transition shadow ${
                hornActive ? "ring-2 ring-[#60a5fa]" : ""
              }`}
              onClick={() => setHornActive(true)}
            >
              <GiCircularSawblade />
            </button>
            <label className="flex items-center gap-3 ml-3 cursor-pointer select-none">
              <span className="text-white text-lg font-medium">Lock</span>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={isLocked}
                  onChange={(e) => setIsLocked(e.target.checked)}
                  className="sr-only peer"
                  id="lock-toggle"
                />
                <div
                  className={`
        block w-12 h-7 rounded-full
        transition-colors duration-300
        ${isLocked ? "bg-green-500" : "bg-red-500"}
        peer-focus:outline peer-focus:ring-2 peer-focus:ring-blue-300
      `}
                />
                <div
                  className={`
        absolute left-1 top-1 w-5 h-5 rounded-full
        bg-white shadow-md
        transition-transform duration-300
        ${isLocked ? "translate-x-5" : ""}
      `}
                />
              </div>
            </label>
          </div>
          {/* Park Button */}
          <button className="bg-[#232b38] active:bg-[#334155] rounded-lg w-24 h-24 flex items-center justify-center text-5xl shadow transition border-[3px] border-[#283446]">
            <span className="text-[#60a5fa] text-4xl">
              <FaPowerOff />
            </span>
          </button>
        </div>
        {/* Right Controls */}
        <div className="col-span-2 flex flex-col gap-12 items-center justify-center w-full h-full">
          <button className="bg-[#232b38] hover:bg-[#334155] active:bg-[#313946] rounded-lg w-[130px] h-[120px] flex items-center justify-center text-5xl shadow transition">
            &#8592;
          </button>
          <button className="bg-[#232b38] hover:bg-[#334155] active:bg-[#313946] rounded-lg w-[130px] h-[120px] flex items-center justify-center text-5xl shadow transition">
            &#8594;
          </button>
        </div>
      </main>
    </div>
  );
}
