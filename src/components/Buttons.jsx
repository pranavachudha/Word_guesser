import { use, useEffect, useState } from "react"
import { nanoid } from 'nanoid'

export default function Buttons(props) {
    const alphabets = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O',
                        'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
    

    const [word, setWord] = useState(Array(8).fill("_"))
    
    const [dispWord, setDispWord] = useState(Array(8).fill(<span className="letter">_</span>))

    
    
        // decides what color the letter should be (red or green)
    function handleColor(event) {
        //under construction
        const temp = [...word]
        console.log(props.word)
        if(!props.word.includes(event.currentTarget.value)) {
            props.changeLives()
        }
        event.currentTarget.style.backgroundColor = (props.word.includes(event.currentTarget.value))? "green" : "red"
        event.currentTarget.style.color = "white"
        event.currentTarget.disabled = true
        
        for (let i = 0; i < props.word.length; i++) {
            if(props.word[i] === event.currentTarget.value) {
                temp[i] = event.currentTarget.value
            }
        }

        setWord(temp)
        setDispWord(temp.map((value) => <span className="letter">{value}</span>))

        if (!temp.includes("_")) {
            props.changeWon()
            props.gameOver()
            
        }
    }




    return (
        <>
            <div className="word">
                {dispWord}
            </div>

            <div className="alpha-container">
                {alphabets.map((value) => <button 
                                                className="alpha" 
                                                key={value} 
                                                id={value} 
                                                onClick={handleColor} 
                                                value={value}
                                                disabled={props.disabled}
                                            >{value}</button>)}
            </div>
        </>
    )
}