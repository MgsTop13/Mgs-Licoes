import "./del.scss"
import { useEffect, useState } from "react";
import api from "../../axios.js"
import { useNavigate } from "react-router";


export default function Del({ onClose, nameLicao, school }) {
    const navigate = useNavigate();

    async function Deletar() {
        try {
            const response = await api.delete(`/DeletarLicao/${nameLicao}`)
            if (response.data.banco.error === null) {
                alert("Atividade deletada!")
                onClose();
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <section className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="page-remover">
                    <h1>Você tem certeza que quer remover a atividade "{nameLicao}"?</h1>
                </div>
                <div className="btns">
                    <button className="confirm" onClick={Deletar}>Sim, remover</button>
                    <button className="fechar" onClick={onClose}>Cancelar</button>
                </div>
            </section>
        </div>
    );
}