import appExpress, { response } from "express";

// Se crea un Router con express
const estado_servidor = appExpress.Router();

// responde con un JSON que indica que la Api esta andando
estado_servidor.get("/", (req, res) => {
  res.json({ response: "Api iniciada y escuchando ..." });
});


export default estado_servidor;
