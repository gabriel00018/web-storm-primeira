import css from "./Header.module.css"

export default function Header({ titulo = "Texto padrão", tema = "claro"}) {
    return (
        <header className="container" >
            <div className="row">
                <div className="col-12" >
                    Tituloooo
                </div>
            </div>


        </header>
    )
}