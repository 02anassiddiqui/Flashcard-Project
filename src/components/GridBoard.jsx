import { useMemo, useRef, useState } from "react";
import Card from "./Card";
import Audio from "../assets/src_assets_audio-1.mp3";


const GridBoard = () => {
    const data = useMemo(()=>{
         const baseData = Array.from({length:10},(_,i)=> i+1) //[1,2,3,4,5,6,7,8,9,10]
  return [...baseData, ...baseData].sort(()=> Math.random() - 0.5) //shuffle the array
    },[]) // runs only once
    

    const [flippedCards, setFlippedCards] = useState([])
    const [matchedCards, setMatchedCards] = useState([])
    const audio = useRef(null);
    
    const handleClick = (index) => {

        if(audio.current){
            audio.current.currentTime = 0; //restart sound
            audio.current.play();
        }

        //prevent clicling the same card twice
        if(flippedCards.includes(index) || matchedCards.includes(index)) return


        //flip the card
        const newFlippedCard = [...flippedCards, index]
        setFlippedCards(newFlippedCard)

        //If two cards are flipped, check for a match
        if(newFlippedCard.length === 2){
         const [first,second] = newFlippedCard
         if(data[first] === data[second]){
            setMatchedCards(prev => [...prev, first, second])

         }

         //Reset after a short delay
         setTimeout(()=>setFlippedCards([]),800)
    }
}
    return (
        <div className="grid grid-cols-5 justify-center items-center gap-6">
            <audio src={Audio} ref={audio}></audio>
            {data.map((item, index) => (
                 <Card 
                 key={index}
                 data={item}
                 index={index}
                 handleClick={handleClick}
                 flipped={flippedCards.includes(index) || matchedCards.includes(item)

                 }
                 />
            ))}
           
        </div>
        
    )
}

export default GridBoard;