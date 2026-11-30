import { Link } from "react-router-dom";
import { usePagina } from "../hooks/usePagina";

export default function NaoEncontrada() {
    usePagina("Página não encontrada | Pedro Menezes & Bruna Tattoo");

    return (
        <main className="page page-404">
            <div className="wrap">
                <p className="page-code">404</p>
                <h1>essa página não existe</h1>
                <p className="lead">O endereço pode ter mudado ou foi digitado errado. Os trabalhos e o contato estão na página inicial.</p>
                <div className="page-actions">
                    <Link className="btn lilac" to="/">Voltar para o início</Link>
                    <a className="link" href={`${import.meta.env.BASE_URL}#trabalhos`}>Ver trabalhos</a>
                </div>
            </div>
        </main>
    );
}
