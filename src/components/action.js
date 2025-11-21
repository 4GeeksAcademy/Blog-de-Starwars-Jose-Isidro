
export async function cargarPersonajes(funcion, store) {
    if (store.personajes.length > 0) return; 
    try {
        const response = await fetch("https://www.swapi.tech/api/people/");
        const data = await response.json();

        const personajes = await Promise.all(
            data.results.map(async (item) => {
                const res = await fetch(item.url);
                const detail = await res.json();
                const detalles = await detail.result.properties
                return {
                    uid: item.uid,
                    name: item.name,
                    ...detalles
                };
            })
        );

        funcion({
            type: "cargar_personajes",
            payload: personajes
        });

    } catch (error) {
        console.log("Error cargando personajes:", error);
    }
}

export function cargarPlanetas(funcion) {
    fetch("https://www.swapi.tech/api/planets/")
        .then(Response => Response.json())
        .then(data => {
            console.log(data.results)
            funcion({ type: 'cargar_planetas', payload: data.results })
        })
        .catch(error => console.log(error))
}