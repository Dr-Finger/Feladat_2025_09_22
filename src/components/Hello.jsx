function Hello() {
    const sayHello = () => {
        window.alert("Helló világ!")
    }
    const sayHelloVki = (nev) => {
        window.alert("Helló, " +nev+ "!")
    }
    var vki = "Mekk Elek";
    return(
        <>
            <button onClick={sayHello}>Helló</button>
            <button>Hello </button>
        </>
    )
}
export default Hello