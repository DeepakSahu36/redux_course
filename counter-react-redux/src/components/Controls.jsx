import { useRef } from "react";
import { useDispatch } from "react-redux";

function Controls() {
  const dispatch = useDispatch();
  let inputText = useRef();
  const handleInc = function () {
    dispatch({
      type: "INCREMENT",
    });
  };

  const handleDec = function () {
    dispatch({
      type: "DECREMENT",
    });
  };

  const handleAdd = function () {
    dispatch({
      type: "ADDITION",
      payload: {
        number: Number(inputText.current.value),
      },
    });

    inputText.current.value = "";
  };

  const handleSub = function () {
    dispatch({
      type: "SUBSTRACTION",
      payload: {
        number: Number(inputText.current.value),
      },
    });

    inputText.current.value = "";
  };

  const handlePrivacyToggle = function () {
   dispatch({
    type : "PRIVACY_TOGGLE"
   })
  };

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button type="button" className="btn btn-primary" onClick={handleInc}>
          +1
        </button>

        <button type="button" className="btn btn-success" onClick={handleDec}>
          -1
        </button>
        <button
          type="button"
          className="btn btn-warning"
          onClick={handlePrivacyToggle}
        >
          Privacy Toggle
        </button>
      </div>

      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center control-row">
        <input type="text" ref={inputText} placeholder="Enter a number" />
        <button type="button" className="btn btn-info" onClick={handleAdd}>
          Add
        </button>
        <button type="button" className="btn btn-danger" onClick={handleSub}>
          Sub
        </button>
      </div>
    </>
  );
}

export default Controls;
