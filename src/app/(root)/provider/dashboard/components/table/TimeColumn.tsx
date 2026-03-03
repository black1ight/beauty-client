type TimeColumnProps = {
  times: string[]
  side: "right" | "left"
}

export function TimeColumn({ times, side }: TimeColumnProps) {
  return (
    <div className="">
      <div className="h-12 border-b border-r "></div>
      {times.map((time, id) => (
        <div
          className={`px-2.5 flex border-b ${side === "left" ? "border-r" : "border-l"} h-7 justify-end items-center font-semibold text-sm text-black/70 ${id % 2 !== 0 && "text-xs  text-stone-400 font-semibold"} `}
          key={time}
        >
          {time}
        </div>
      ))}
    </div>
  )
}
