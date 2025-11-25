import useGlobalReducer from "../hooks/useGlobalReducer";
import { useParams } from "react-router-dom";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";

export function Vehiculo() {
    const { uidVehiculo } = useParams();
    const { store, dispatch } = useGlobalReducer();
    const vehiculo = store.vehiculos.find(p => p.uid == uidVehiculo);
    return (
        <div className="container p-5">
            <div className="d-flex justify-content-between">
                <img src={rigoImageUrl} alt="" className="imgpersonaje ratio ratio-4x3 mb-2" />
                <div className="text-center px-5">
                    <h1>{vehiculo.name}</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure tenetur velit blanditiis exercitationem non, ipsum ratione, voluptate recusandae doloribus quo modi. Saepe earum optio similique magni quod. Dignissimos, pariatur quae? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas temporibus minima magnam non dolores distinctio et rem est aliquid ad labore, minus fuga, perspiciatis debitis doloremque omnis facilis pariatur provident.</p>
                </div>
            </div>
            <div className="container-fluid border-top my-5 border-danger">
                <div className="row my-2 text-danger mx-5 mt-4 text-center">
                    <div className="col">
                        <h5>name</h5>
                        <h5>{vehiculo.name}</h5>
                    </div>
                    <div className="col">
                        <h5>Consumables</h5>
                        <h5>{vehiculo.consumables}</h5>
                    </div>
                    <div className="col">
                        <h5>Cargo Capacity</h5>
                        <h5>{vehiculo.cargo_capacity}</h5>
                    </div>
                    <div className="col">
                        <h5>Passengers</h5>
                        <h5>{vehiculo.passengers}</h5>
                    </div>
                    <div className="col">
                        <h5>Length</h5>
                        <h5>{vehiculo.length}</h5>
                    </div>
                    <div className="col">
                        <h5>Cost in Credits</h5>
                        <h5>{vehiculo.cost_in_credits}</h5>
                    </div>
                </div>
            </div>

        </div>
    )
}