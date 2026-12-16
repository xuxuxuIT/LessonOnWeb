import {
  SET_TODO_INPUT,
  ADD_TODO,
  REMOVE_TODO,
  TOGGLE_TODO,
} from "./constants";

export const initState = {
  todos: [],
  todoInput: "",
};

function reducer(state, action) {
  switch (action.type) {
    // Cập nhật nội dung input
    case SET_TODO_INPUT:
      return {
        ...state,
        todoInput: action.payload,
      };

    // Thêm công việc
    case ADD_TODO:
      return {
        ...state,
        todos: [...state.todos, action.payload],
        todoInput: "",
      };

    // Xóa công việc
    case REMOVE_TODO:
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    // Đánh dấu hoàn thành / chưa hoàn thành
    case TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };

    default:
      return state;
  }
}

export default reducer;
