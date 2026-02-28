const Card = ({data,index,handleClick,flipped}) => {
    return (
        <div className="w-20 h-20 cursor-pointer" onClick={() => handleClick(index)}>
            <div className={`relative w-full h-full transform-3d duration-500
                ${flipped ? 'rotate-y-180' : ""}
                `}>
                {/* Front Side */}
                <div className="absolute w-full h-full rounded-lg text-fuchsia-100 bg-fuchsia-950 flex justify-center items-center text-xl shadow-lg shadow-[#47023598] backface-hidden">?</div>
                {/* Back Side */}
                <div className="absolute w-full h-full rounded-lg bg-fuchsia-200 text-fuchsia-950 flex justify-center items-center text-xl shadow-2xl shadow-[#47023598] rotate-y-180 backface-hidden">{data}</div>
            </div>
        </div>
    )
}

export default Card