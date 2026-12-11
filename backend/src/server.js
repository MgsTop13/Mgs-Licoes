import { adicionarRotas } from "./rotas.js"
import express from "express"
import cors from "cors"

const api = express();
const porta = 5010;

api.use(cors());
api.use(express.json());

adicionarRotas(api);

api.listen(porta, () => 
    console.log(`Server is running on port:${porta}`)
);