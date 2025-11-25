import useGlobalReducer from "../hooks/useGlobalReducer";
import { useParams } from "react-router-dom";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";

export function Personajes() {
    const { uid } = useParams();
    const { store, dispatch } = useGlobalReducer()
    const personaje = store.personajes.find(p => p.uid == uid);
    return (
        <div className="container p-5">
            <div className="d-flex justify-content-between">
                <img src={rigoImageUrl} alt="" className="imgpersonaje ratio ratio-4x3 mb-2" />
                <div className="text-center px-5">
                    <h1>{personaje.name}</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure tenetur velit blanditiis exercitationem non, ipsum ratione, voluptate recusandae doloribus quo modi. Saepe earum optio similique magni quod. Dignissimos, pariatur quae? Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas temporibus minima magnam non dolores distinctio et rem est aliquid ad labore, minus fuga, perspiciatis debitis doloremque omnis facilis pariatur provident.</p>
                </div>
            </div>
            <div className="container-fluid border-top my-5 border-danger">
                <div className="row my-2 text-danger mx-5 mt-4 text-center">
                    <div className="col">
                        <h5>name</h5>
                        <h5>{personaje.name}</h5>
                    </div>
                    <div className="col">
                        <h5>Birth<br />Year</h5>
                        <h5>{personaje.birth_year}</h5>
                    </div>
                    <div className="col">
                        <h5>Gender</h5>
                        <h5>{personaje.gender}</h5>
                    </div>
                    <div className="col">
                        <h5>Height</h5>
                        <h5>{personaje.height}</h5>
                    </div>
                    <div className="col">
                        <h5>Skin<br /> Color</h5>
                        <h5>{personaje.skin_color}</h5>
                    </div>
                    <div className="col">
                        <h5>Eye<br />Color</h5>
                        <h5>{personaje.eye_color}</h5>
                    </div>
                </div>
            </div>

        </div>
    )
}