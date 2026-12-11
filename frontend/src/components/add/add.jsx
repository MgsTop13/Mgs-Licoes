import "./add.scss"
import { useState } from "react";
import api from "../../axios.js"


export default function Add({ onClose, school }) {
    const [nomeLicao, setNomeLicao] = useState('');
    const [materia, setMateria] = useState('');
    const [descricao, setDescricao] = useState('');
    const [data, setData] = useState('');
    const [carregando, setCarregando] = useState(false)
    const [nameUser, setNameUser] = useState('');
    async function Enviar() {
        if (!nomeLicao || !materia || !descricao || !data) {
            return alert("Preencha todos os campos obrigatórios!");
        }

        try{
            const response = await api.post("/EnviarLicao",{
                username: nameUser.trim(),
                title: nomeLicao.trim(),
                description: descricao.trim(),
                materia: materia.trim(),
                data: data.trim(),
                escola: school.toLowerCase().trim()
            })
            setCarregando(true);
            alert("Atividade enviada!")
            onClose();
        } catch(error){
            alert(error.message)
        }

    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <section className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="enviar">
                    <h3>Nome Prof</h3>
                    <input
                        type="text"
                        placeholder="Revolução Industrial"
                        value={nameUser}
                        onChange={e => setNameUser(e.target.value)}
                        required
                    />
                    <h3>Nome da Lição</h3>
                    <input
                        type="text"
                        placeholder="Revolução Industrial"
                        value={nomeLicao}
                        onChange={e => setNomeLicao(e.target.value)}
                        required
                    />

                    <h3>Descrição</h3>
                    <input
                        type="text"
                        placeholder="Explicar o processo"
                        value={descricao}
                        onChange={e => setDescricao(e.target.value)}
                        required
                    />

                    <h3>Data de entrega</h3>
                    <input
                        type="date"
                        value={data}
                        onChange={e => setData(e.target.value)}
                        required
                    />

                    <h3>Nome da Matéria</h3>
                    <input
                        type="text"
                        placeholder="História"
                        value={materia}
                        onChange={e => setMateria(e.target.value)}
                        required
                    />


                    <button
                        onClick={Enviar}
                        disabled={carregando}
                        className="botao"
                    >
                        {carregando ? 'Enviando...' : 'Enviar Atividade'}
                    </button>
                </div>
                <button className="fechar" onClick={onClose}>Fechar</button>
            </section>
        </div>
    )
}