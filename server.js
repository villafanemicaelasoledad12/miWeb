
import PromptSync from "prompt-sync";
const prompt = PromptSync( )

const fecha = prompt ('Ingrese una fecha:')
const url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${fecha}/v1/currencies/eur.json`;


async function cotizacion() {
  const response = await fetch(url)
  if (!response.ok) {
    return res.status(400).json({ error: "Fecha no validad o datos no disponibles" });
  }
  const data = await response.json();
  const cotizacionARS = data.eur.ars;
  console.log(cotizacionARS)

}



cotizacion()