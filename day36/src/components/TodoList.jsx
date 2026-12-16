import { useReducer } from "react";

const initState = {
  job: "",
  jobs: [],
};

const SET_JOB = "set_job";
const ADD_JOB = "add_job";
const DELETE_JOB = "delete_job";

// Actions
const setJob = (payload) => {
  return {
    type: SET_JOB,
    payload,
  };
};

const addJob = (payload) => {
  return {
    type: ADD_JOB,
    payload,
  };
};

const deleteJob = (payload) => {
  return {
    type: DELETE_JOB,
    payload,
  };
};

// Reducer
const reducer = (state, action) => {
  switch (action.type) {
    case SET_JOB:
      return {
        ...state,
        job: action.payload,
      };

    case ADD_JOB:
      return {
        ...state,
        job: "",
        jobs: [...state.jobs, action.payload],
      };

    case DELETE_JOB:
      const newJobs = [...state.jobs];
      newJobs.splice(action.payload, 1);

      return {
        ...state,
        jobs: newJobs,
      };

    default:
      throw new Error("Invalid action.");
  }
};

function UseReducer() {
  const [state, dispatch] = useReducer(reducer, initState);

  const { job, jobs } = state;

  const handleSubmit = () => {
    if (!job.trim()) return;

    dispatch(addJob(job.trim()));
  };

  const handleDelete = (index) => {
    dispatch(deleteJob(index));
  };

  return (
    <div style={{ padding: "0 20px" }}>
      <h2>Todo List</h2>

      <input
        value={job}
        placeholder="Enter todo..."
        onChange={(e) => {
          dispatch(setJob(e.target.value));
        }}
      />

      <button onClick={handleSubmit}>Add</button>

      <ul>
        {jobs.map((job, index) => (
          <li key={index}>
            {job}{" "}
            <span
              onClick={() => handleDelete(index)}
              style={{ cursor: "pointer", color: "red" }}
            >
              &times;
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UseReducer;
