import { LoadTasks, InsertTask, DeleteTask } from "../repository/licaoR.js"

import { Router } from "express"
const endpoint = Router();

endpoint.get("/CarregarLicoes/:school", async (req, res) => {
    try {
        const school = String(req.params.school).toLowerCase().trim();
        const tasks = await LoadTasks(school);

        res.status(200).send({
            taskInfo: tasks
        })

    } catch (error) {
        res.status(500).send({
            error: error.message,
            details: "Sorry, we cannot list these tasks!"
        })

    }
})

endpoint.post("/EnviarLicao", async (req, res) => {
    try {
        const dadosLicao = req.body;
        console.log(dadosLicao)
        const InsertTaskData = await InsertTask(dadosLicao);

        res.status(200).send({ 
            Inserted: InsertTaskData
        })

    } catch (error) {
        res.status(500).send({ 
            error: error.message,
            details: "Sorry, we cannot insert this task!" 
        })
    }
})

endpoint.delete("/DeletarLicao/:nomeLicao", async (req, res) => {
    try {
        const name = req.params.nomeLicao;
        const SucessToDelete = await DeleteTask(name);

        res.status(200).send({ 
            deleted: SucessToDelete 
        });

    } catch (error) {
        res.status(500).send({
            error: error.message,
            details: "Sorry, we cannot delete this task!"
        })
    }
})


export default endpoint;