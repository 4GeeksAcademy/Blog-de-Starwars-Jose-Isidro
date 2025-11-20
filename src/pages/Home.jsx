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
		<div className="text-center mt-5">
			{store.personajes.map((item)=>(
				<div key={item.uid}>
					<div>{item.name}</div>
				</div>
			))}
			{store.planetas.map((planeta)=>(
				<div key={planeta.uid}>
					<div>{planeta.name}</div>
				</div>
			))}
		</div>
	);
}; 