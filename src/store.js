export const initialStore = () => {
  return {
    personajes: [],
    planetas: [],
    vehiculos: [],
    favorites: [],
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case 'add_task':

      const { id, color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };

    case 'cargar_personajes':
      return {
        ...store,
        personajes: action.payload
      };

    case 'cargar_planetas':
      return {
        ...store,
        planetas: action.payload
      };

    case 'cargar_vehiculos':
      return {
        ...store,
        vehiculos: action.payload
      }
    case "agregar_favorito":
      if (store.favorites.some((item) => item.uid === action.payload.uid)) {
        return store;
      }

      return {
        ...store,
        favorites: [...store.favorites, action.payload]
      };
    case "eliminar_favoritos":
      return{
        ...store,
        favorites: store.favorites.filter((item)=> item.uid !== action.payload)
      }
    default:
      throw Error('Unknown action.');
  }
}
