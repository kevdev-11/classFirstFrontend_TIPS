

const methodToChangeStates = () => {
    
    const [text, setText] = useState(""); // este valor del useState debe ser un string vacío

    const handleButton = () => {
        setText(text)
    }

    const handleText = () => {
        `Hola ${setText(text)} este valor es el que sale ahora`
    }

    return (
        <>
        <div>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} /> {/* el (e) es un evento */}
            <h1>{text}</h1> {/* valor visible, recordemos que el value = estado actual o el que se defina ("") */}
            {/* tres formas de llamar con el onClick el cambio de estado presente en onChange */}
            <button onClick={()=>`Hola ${alert(text)} estas observando cómo funciona este evento`}></button> 
            <button onClick={`Hola ${handleButton()} estas observando cómo funciona este evento`}></button> 
            <button onClick={handleText()}></button> 
            {/* esto renderiza el valor del input (casilla de datos visible) */}
        </div>
        </>
    )
}