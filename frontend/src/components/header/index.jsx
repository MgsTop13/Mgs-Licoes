import "./index.scss";
import { Link } from "react-router";

export default function Header({ page }) {
    const isHome = page == "Home";

    return (
        <>
            {!isHome && (
                <header className="header1">
                    <Link to="/">
                        <span>Voltar</span>
                    </Link>
                    <div className="PageAtual">
                        <h1>{page}</h1>
                    </div>
                </header>


            )}
            {isHome && (
                <header className="header1">
                    <div className="PageAtual">
                        <h1>{page}</h1>
                    </div>
                </header>
            )}

        </>

    )
}