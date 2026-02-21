const redux = require("redux");

// Actions
const ADD_TODO = "ADD TODO";
const TOGGLE_TODO = "Toggle Todo";

// Actions Creators

const addToDo = (text) => ({ text, type: ADD_TODO });
const toggleToDo = (index) => ({ index, type: TOGGLE_TODO });

// Initial State

const initialState = {
  todos: [],
};

// Reducers
// musr return new state
function todoReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            text: action.text,

            completed: false,
          },
        ],
      };

    case TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map((todo, index) => {
          if (index === action.index) {
            return {
              ...todo,
              completed: !todo.completed,
            };
          }

          return todo;
        }),
      };

    default:
      return state;
  }
}


// Creating store

const store = redux.createStore(todoReducer);

// Dispatch actions 
store.dispatch(addToDo("Learn Redux"));
store.dispatch(addToDo("Office at 9am"));
store.dispatch(toggleToDo(0));


// Read data from store
console.log(store.getState());


//Flow of your program: Action Creator → Dispatch → Reducer → Store Updated → getState()
