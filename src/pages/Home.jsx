import { useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { cargarPersonajes, cargarPlanetas } from "../components/action.js";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	useEffect(() => {
		if (store.personajes.length === 0) {
			cargarPersonajes(dispatch, store);
		}
	}, []);

	return (
		<div className="container text-center mt-5">
			<div className="cards-scroll-container">
				{store.personajes.map((item) => (
					<div className="card tamaño-card" key={item.uid} style={{ width: "18rem" }}>
						<img src="src/assets/img/rigo-baby.jpg" className="card-img-top ratio ratio-16x9" alt="..." />
						<div className="card-body">
							<h5 className="card-title">{item.name}</h5>
							<p className="card-text">{item.gender}</p>
							<div>
								<a href="#" className="btn btn-primary">Learn more!</a>
								<a href="#" className="btn"><i class="fa-regular fa-heart" style={{color: "#FFD43B;"}}></i></a>
							</div>

						</div>
					</div>
				))}
			</div>
			{store.planetas.map((planeta) => (
				<div key={planeta.uid}>
					<div>{planeta.name}</div>
				</div>
			))}
		</div>
	);
}; 