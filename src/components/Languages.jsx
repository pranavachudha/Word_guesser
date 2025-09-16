export default function Languages(props) {
    const languages = ["Python", "HTML", "CSS", "JavaScript", "React", "C", "Java", "C++"]

    return (
        <>
            <div className="languages">
                {languages.map((lang, index) => {
                    return <span
                        key={index}
                        className={`language lang-${index + 1}`}
                        style={{
                            opacity: (props.lives) >= (index)? 1 : 0.3
                        }}>{lang}</span>
                        
                })}
            </div>
        </>
    )
}