export const initialStore = () => {
  return {
    personajes: [],
    planetas: [],
    moviles:[],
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

    case 'cargar_moviles':
      return {
        ...store,
        moviles: action.payload
      }
    default:
      throw Error('Unknown action.');
  }
}
