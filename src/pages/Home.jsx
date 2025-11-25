import { useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { cargarPersonajes, cargarPlanetas, cargarVehiculos } from "../components/action.js";
import { Link } from "react-router-dom";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	useEffect(() => {
		if (store.personajes.length === 0 && store.planetas.length === 0 && store.vehiculos.length === 0
		) {
			cargarPersonajes(dispatch, store);
			const cargarPaginaPlanetas = setTimeout(() => {
				cargarPlanetas(dispatch, store)

			}, 3000)
			const cargarPaginaVehiculos = setTimeout(() => {
				cargarVehiculos(dispatch,store)
			}, 6000); 
			return () => {
				clearTimeout(cargarPaginaPlanetas)
				clearTimeout(cargarPaginaVehiculos)
			}

			
		}

	}, []);

	return (
		<div className="container text-center mt-5 my-2">
			<h1 className="d-flex justify-content-start my-4 text-danger">Characters</h1>
			<div className="cards-scroll-container mb-5">
				{store.personajes.map((personaje) => (
					<div className="card tamaño-card p-1" key={personaje.uid} style={{ width: "18rem" }}>
						<img src="src/assets/img/rigo-baby.jpg" className="card-img-top ratio ratio-16x9" alt="..." />
						<div className="card-body text-start">
							<h5 className="card-title">{personaje.name}</h5>
							<p>Gender: {personaje.gender}</p>
							<p>Hair Color: {personaje.hair_color}</p>
							<p>eye-color: {personaje.eye_color}</p>
							<div className="d-flex justify-content-between">
								<Link type="button" className="btn btn-outline-primary" to={`/personajes/${personaje.uid}`}>Learn more!</Link>
								<button className="btn btn-outline-warning"
									onClick={() =>
										dispatch({ type: 'agregar_favorito', payload: { ...personaje, type: "personaje" } })}>
									<i className={store.favorites.some(fav => fav.uid === personaje.uid && fav.type === "personaje")
										? "fa-solid fa-heart"
										: "fa-regular fa-heart"
									}
									></i></button>
							</div>
						</div>
					</div>
				))}
			</div>
			<h1 className="d-flex justify-content-start my-4 text-danger">Planets</h1>
			<div className="cards-scroll-container mb-5">
				{store.planetas.map((planeta) => (
					<div className="card tamaño-card p-1" key={planeta.uid} style={{ width: "18rem" }}>
						<img src="src/assets/img/rigo-baby.jpg" className="card-img-top ratio ratio-16x9" alt="..." />
						<div className="card-body text-start">
							<h5 className="card-title">{planeta.name}</h5>
							<p>Population: {planeta.population}</p>
							<p>terrain: {planeta.terrain}</p>
							<div className="d-flex justify-content-between">
								<Link type="button" className="btn btn-outline-primary" to={`/planeta/${planeta.uid}`}>Learn more!</Link>
								<button className="btn btn-outline-warning"
									onClick={() =>
										dispatch({ type: 'agregar_favorito', payload: { ...planeta, type: "planeta" } })}>
									<i className={store.favorites.some(fav => fav.uid === planeta.uid && fav.type === "planeta")
										? "fa-solid fa-heart"
										: "fa-regular fa-heart"
									}
									></i></button>
							</div>
						</div>
					</div>
				))}
			</div>
			<h1 className="d-flex justify-content-start my-4 text-danger">vehicle</h1>
			<div className="cards-scroll-container mb-5">
				{store.vehiculos.map((vehiculo)=>(
					<div className="card tamaño-card p-1" key={vehiculo.uid} style={{ width: "18rem" }}>
						<img src="src/assets/img/rigo-baby.jpg" className="card-img-top ratio ratio-16x9" alt="..." />
						<div className="card-body text-start">
							<h5 className="card-title">{vehiculo.name}</h5>
							<p>Cost in Credits: {vehiculo.cost_in_credits}</p>
							<p>vehicle Class: {vehiculo.vehicle_class}</p>
							<div className="d-flex justify-content-between">
								<Link type="button" className="btn btn-outline-primary" to={`/vehiculo/${vehiculo.uid}`}>Learn more!</Link>
								<button className="btn btn-outline-warning"
									onClick={() =>
										dispatch({ type: 'agregar_favorito', payload: { ...vehiculo, type: "vehiculo" } })}>
									<i className={store.favorites.some(fav => fav.uid === vehiculo.uid && fav.type === "vehiculo")
										? "fa-solid fa-heart"
										: "fa-regular fa-heart"
									}
									></i></button>
							</div>
						</div>
					</div>
				))}
			</div>

		</div>
	);
}; 