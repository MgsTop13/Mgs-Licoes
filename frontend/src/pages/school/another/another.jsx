import "./another.scss";
import "../../../scss/global.scss";
import "../../../scss/fonts.scss";

import { useState, useEffect } from "react";
import api from "../../../axios.js"

import Add from "../../../components/add/add.jsx";
import Del from "../../../components/del/del.jsx";
import Header from "../../../components/header";
const page = "Escola-Mgs";

export default function Another() {
    const [licao, setLicao] = useState([]);
    const [modalAdd, setModalAdd] = useState(false);
    const [modalDel, setModalDel] = useState(null);
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState({ error: " ", details: " " })

    async function CarregarLicoes() {
        try {
            const response = await api.get(`/CarregarLicoes/${page}`);
            setLicao(response.data.atividades.data)
        } catch (error) {
            setError(error)
            console.error(error);
        }
    }


    function ShowModalAdd() {
        setModalAdd(prev => !prev);
    }

    const ShowModalDel = (id) => {
        setModalDel(id)
    }

    const closeModalDel = () => {
        setModalDel(null)
    }

    const closeModalAdd = () => {
        setModalAdd(false)
    }

    return (
        <main className="another">
            <Header page={"Escola-Mgs"} />
            <section className="licoes">
                {licao.map((licao) => {
                    const dataFormatada = new Date(licao.data_entrega).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric"
                    });
                    return (
                        <section className="dados" key={licao.id_licao}>
                            <h2>Titulo</h2>
                            <h3>{licao.titulo_licao}</h3>
                            <h2>Descrição</h2>
                            <h3>{licao.descricao_licao}</h3>
                            <h2>Matéria</h2>
                            <h3>{licao.materia}</h3>
                            <h2>Data de entrega</h2>
                            <h3>{dataFormatada}</h3>
                            <h2>Autor</h2>
                            <h3>{licao.name}</h3>
                            <div className="remover" onClick={() => ShowModalDel(licao.titulo_licao)}>
                                <h5>{modalDel ? "Fechar" : "Remover"}</h5>
                            </div>
                        </section>
                    )
                })}
            </section>
            <div className="botoes">
                <button onClick={CarregarLicoes}>Carregar lições</button>
                <button onClick={ShowModalAdd}>
                    {modalAdd ? "Fechar" : "Adicionar Lição"}
                </button>
            </div>
            {modalAdd && (
                <Add
                    onClose={closeModalAdd}
                    school="Escola-Mgs"
                />
            )}
            {modalDel && (
                <Del
                    onClose={closeModalDel}
                    nameLicao={modalDel}
                    school="Escola-Mgs"
                />
            )}
        </main>
    )
}