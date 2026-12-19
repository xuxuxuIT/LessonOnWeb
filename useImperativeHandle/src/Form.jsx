import { forwardRef, useImperativeHandle } from "react";

const Form = forwardRef((props, ref) => {
  useImperativeHandle(ref, () => {
    return {
      test: () => {
        alert("Testing");
      },

      submit: () => {
        alert("Submitted!");
      },
    };
  });

  return (
    <form>
      <h2>Login Form</h2>
    </form>
  );
});

export default Form;
