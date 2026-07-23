import Button from "./Button";

const Card = ({titulo, professor = "Não definido", horas, rosa, onclick, desc}) => {
    return (
        <>
        <div className={`${rosa? "div-rosa":"div-preto"} div-card`}>
            <h1>{titulo}</h1>
            <h2>{professor}</h2>
            <p>{horas}</p>
            <Button desc={desc} onclick={onclick}/>
        </div>
        
        </>
    )
}

export default Card;
