import { useState } from "react";

export default function PracticeCounter(){
    const [count, setCount] = useState(0);

    function addOne(){
        setCount(previousCount => {
            if (previousCount < 5) {
                return previousCount + 1
            }
            return previousCount;
        });
    }
    function minusOne(){
        setCount(previousCount => {
            if (previousCount > 1) {
                return previousCount - 1
            }
            return previousCount;
        });
    }
    function resetCounter(){
        setCount(previousCount => 1);
    }

    return (
        <>
        <p className="mt-2 inline-block rounded-full bg-zinc-200 px-2 py-1 text-zinc-600">Pokemon level: {count} / 5</p>
        <div className='flex justify-between gap-4'>
            <button type = "button" className = "py-1 px-3 rounded-full border bg-zinc-200 text-zinc-600" onClick = {addOne}>Add level by one</button>
            <button type = "button" className = "py-1 px-3 rounded-full border bg-zinc-200 text-zinc-600" onClick = {minusOne}>Minus level by 1</button>
            <button type = "button" className = "py-1 px-3 rounded-full border bg-zinc-200 text-zinc-600" onClick = {resetCounter}>Reset level</button>
        </div>
        </>
    )
}