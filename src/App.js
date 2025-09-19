import {useState, useEffect} from 'react';

function Relogio(){
// variável de estado que guarda a hora
const [hora, setHora] = useState(new Date());

useEffect(() => {
  const idInterval = setInterval(()=>{
    console.log("Atualizando o relógio...");
    setHora(new Date());
  }, 1000)

  return() => {
    clearInterval(idInterval);
    console.log("Relógio parado. Interval removido");
  }
},[]);

// O que será rederizado na rela do componente relógio
return(
  <div>
    <h2>Relógio Digital </h2>
    <p>A hora atual é {hora.toLocaleTimeString()}</p>
  </div>
)

}
export default Relogio;
