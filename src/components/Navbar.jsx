import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
	const { store, dispatch } = useGlobalReducer()

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1"><img className="tituloNav" src="https://i.pinimg.com/1200x/b6/af/5a/b6af5aeff0ee43a4253fc70c167bb6db.jpg" alt="" /></span>
				</Link>
				<div className="btn-group">
					<button type="button" className="btn btn-primary dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
						Favorites {store.favorites.length}
					</button>
					<ul className="dropdown-menu">
						{store.favorites.length === 0 && (
							<li className="dropdown-item text-muted">No favorites yet</li>
						)}
						{store.favorites.map((favorite) => (
							<div key={favorite.uid} className="d-flex justify-content-between">
								<li className="dropdown-item">{favorite.name}</li>
								<button className="border border-0 bg-body" type="button" onClick={()=>dispatch({type:'eliminar_favoritos',payload:favorite.uid})}><i className="fa-solid fa-trash"></i></button>
							</div>
							
						))}
					</ul>
				</div>
			</div>
		</nav>
	);
};