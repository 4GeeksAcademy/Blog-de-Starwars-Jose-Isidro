import useGlobalReducer from "../hooks/useGlobalReducer";
import { useParams } from "react-router-dom";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";

export function Planeta() {
    const { uidPlaneta } = useParams();
    const { store, dispatch } = useGlobalReducer()
    const planeta = store.planetas.find(p => p.uid == uidPlaneta);
    return (
        <div className="container p-5">
            <div className="d-flex justify-content-between">
                <img src={rigoImageUrl} alt="" className="imgpersonaje ratio ratio-4x3 mb-2" />
                <div className="text-center px-5">
                    <h1>{planeta.name}</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure tenetur velit blanditiis exercitationem non, ipsum ratione, voluptate recusandae doloribus quo modi. Saepe earum optio similique magni quod. Dignissimos, pariatur quae? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas temporibus minima magnam non dolores distinctio et rem est aliquid ad labore, minus fuga, perspiciatis debitis doloremque omnis facilis pariatur provident.</p>
                </div>
            </div>
            <div className="container-fluid border-top my-5 border-danger">
                <div className="row my-2 text-danger mx-5 mt-4 text-center">
                    <div className="col">
                        <h5>name</h5>
                        <h5>{planeta.name}</h5>
                    </div>
                    <div className="col">
                        <h5>Climate</h5>
                        <h5>{planeta.climate}</h5>
                    </div>
                    <div className="col">
                        <h5>Population</h5>
                        <h5>{planeta.population}</h5>
                    </div>
                    <div className="col">
                        <h5>Orbital<br />Period</h5>
                        <h5>{planeta.orbital_period}</h5>
                    </div>
                    <div className="col">
                        <h5>Rotation<br />Period</h5>
                        <h5>{planeta.rotation_period}</h5>
                    </div>
                    <div className="col">
                        <h5>Diameter</h5>
                        <h5>{planeta.diameter}</h5>
                    </div>
                </div>
            </div>

        </div>
    )
}