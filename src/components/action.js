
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
                    uid: `personaje-${item.uid}`,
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

export async function cargarPlanetas(funcion,store) {
     if (store.planetas.length > 0) return; 
    try {
        const response = await fetch("https://www.swapi.tech/api/planets/");
        const data = await response.json();

        const planetas = await Promise.all(
            data.results.map(async (item) => {
                const res = await fetch(item.url);
                const detail = await res.json();
                const detalles = await detail.result.properties
                return {
                    uid: `planeta-${item.uid}`,
                    name: item.name,
                    ...detalles
                };
            })
        );

        funcion({
            type: "cargar_planetas",
            payload: planetas
        });

    } catch (error) {
        console.log("Error cargando planetas:", error);
    }
}

export async function cargarVehiculos(funcion,store){
    if(store.vehiculos.length > 0) return;
    
    try{
        const response = await fetch('https://www.swapi.tech/api/vehicles/');
        const data = await response.json();

        const vehiculos = await Promise.all(
            data.results.map(async(item)=>{
                const res = await fetch(item.url);
                const detail = await res.json()
                const detalles = await detail.result.properties
                return {
                    uid:`vehiculo-${item.uid}`,
                    name:item.name,
                    ...detalles
                }
            })
        )
        funcion({
            type:'cargar_vehiculos',
            payload:vehiculos
        });
    }
    catch (error){
        console.log('el error es:', error)
    }
}