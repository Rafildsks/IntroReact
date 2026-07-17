const Button = ({desc, onclick}) => {
    return (
        <>
        <button onClick={onclick} tipy="button" className="btn">{desc}</button>
        </>
    )
}

export default Button