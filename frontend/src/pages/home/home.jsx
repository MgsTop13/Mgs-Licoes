import "./home.scss";
import "../../scss/global.scss";
import "../../scss/fonts.scss";

import { Link } from "react-router";
import { useState, useEffect } from "react";

import Header from "../../components/header/";
import api from "../../axios.js"

export default function Home() {
    const [escola, setEscola] = useState([
        { id_escola: 0, name_school: "Benedito", route: "/Benedito" },
        { id_escola: 1, name_school: "Escola-Mgs", route: "/Escola-Mgs" },
    ]);

    const [modal, setModal] = useState(false);

    function Funcionamento() {
        alert("Caso demorar por mais de 5 minutos, contate o ADM para solucionar errors!")
        alert(`Para acessar as escolas, clique ao botão de "Pedir acesso" e aguarde 2 dias ou contate ao ADM`)
    }

    function ShowModal() {
        setModal(!modal);
    }

    return (
        <main className={`main-home`}>
            <Header page={"Home"} />
            <section className={`page-home ${modal ? "open" : "close"}`}>
                {escola.map((item) => {
                    return (
                        <Link className="link" key={item.id_escola} to={item.route}>
                            <section className="dados" id={`${item.id_escola}`}>
                                <h2>Escola</h2>
                                <h3>{item.name_school}</h3>
                            </section>
                        </Link>
                    );
                })}
            </section>
            <div className="botoes">
                <button onClick={Funcionamento}>Dúvidas</button>
            </div>

        </main>
    );
}