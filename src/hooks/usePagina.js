import { useEffect } from "react";

export function usePagina(titulo) {
    useEffect(() => {
        const anterior = document.title;
        document.title = titulo;
        window.scrollTo(0, 0);
        return () => {
            document.title = anterior;
        };
    }, [titulo]);
}
