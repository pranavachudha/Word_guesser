export default function Dialog(props) {
    let style = {
        backgroundColor: props.isWon? "green" : (props.lives >= 0? "purple" : "red")
    }


    return (
        <>
            <div className="dialog-container" style={style}>
                <div className="dialog">
                    {props.isWon? <p>🎉 You have Won! 🎉 Press New game to start guessing again.</p>
                    : <p>{props.lives >= 0? `${props.lives + 1} lives Remaining` : `you have lost 😔. The word is ${props.choice}` }</p>
}
                </div>
            </div>
        </>
    )
}