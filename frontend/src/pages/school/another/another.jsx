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
        setLoading(true);
        try {
            const response = await api.get(`/CarregarLicoes/${page}`);
            setLicao(response.data.taskInfo)
        } catch (error) {
            setError(error)
            console.error(error);
        } finally {
            setLoading(false);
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
        <main className="Another">
            <Header page={page} />
            <section className="licoes">
                {licao.map((licao) => {
                    const dataFormatada = new Date(licao.data_entrega).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric"
                    });
                    return (
                        <section className="dados" key={licao.id_licao}>
                            {/* Topo: botão remover + matéria + data */}
                            <div className="card-topo">
                                <div className="remover" onClick={() => ShowModalDel(licao.titulo_licao)}>
                                    {/* Ícone X pode ser um SVG ou texto */}
                                    <span>✕</span>
                                </div>
                                <span className="materia">{licao.materia}</span>
                                <span className="data">{dataFormatada}</span>
                            </div>

                            {/* Título da lição */}
                            <h3 className="titulo-licao">{licao.titulo_licao}</h3>

                            {/* Descrição */}
                            <p className="descricao">{licao.descricao_licao}</p>

                            {/* Autor */}
                            <p className="autor">{licao.name}</p>
                        </section>
                    );
                })}
            </section>

            <div className="botoes">
                <button onClick={CarregarLicoes}>{loading ? "Carregando..." : "Carregar lições"}</button>
                <button onClick={ShowModalAdd}>
                    {modalAdd ? "Fechar" : "Adicionar Lição"}
                </button>
            </div>

            {modalAdd && <Add onClose={closeModalAdd} school={page} />}
            {modalDel && <Del onClose={closeModalDel} nameLicao={modalDel} school={page} />}
        </main>
    )
}