import Header from "./components/Header"
import Dialog from "./components/Dialog"
import Languages from "./components/Languages"
import Buttons from "./components/Buttons"
import { useEffect, useState, useRef } from "react"
// import { use } from "react"


export default function App() {
    const [choice, setChoice] = useState("")
    const [allWords, setAllWords] = useState([])
    const [isOver, setIsOver] = useState(false)
    const [disabled, setDisabled] = useState(false)
    const [lives, setLives] = useState(7)
    const [isWon, setIsWon] = useState(false)
    
    useEffect(() => {
        fetch("https://random-word-api.vercel.app/api?words=500&length=8&type=uppercase")
        .then(res => res.json())
        .then(data => setAllWords(data)) 
    }, [])

    useEffect(() => {
        if(allWords.length != 0)
            newgame()
    }, [allWords])

    // Mean to be called whenever the newgameBtn is pressed
    function newgame() {
        const newChoice = allWords[Math.floor(Math.random() * allWords.length)]
        setChoice(newChoice)
        setIsOver(false)
        setDisabled(false)
        setLives(7)
        setIsWon(false)
    }

    function gameOver() {
        setIsOver(true)
        setDisabled(true)
    }

    function changeLives() {
        console.log(lives)
        setLives(prev => prev - 1)
        if (lives <= 0) {
            gameOver()
        }
    }

    function changeWon() {
        setIsWon(true)
    }

    return (
        <>
            <main>
                <Header />
                <Dialog lives={lives} choice={choice} isWon={isWon}/>
                <Languages lives={lives}/>
                <Buttons 
                    key={choice} 
                    word={choice} 
                    gameOver={gameOver} 
                    disabled={disabled} 
                    changeLives={changeLives} 
                    changeWon={changeWon}
                />

                { isOver ? <button className="new-game" onClick={newgame}>New Game</button> : null}
            </main>
        </>
    )
}