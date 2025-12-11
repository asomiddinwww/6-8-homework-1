import { useDispatch, useSelector } from "react-redux";
import { decrement, increment2, incrment } from "./store/countSlice";

const App = () => {
  const { count } = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>app {count}</h1>
      <button onClick={() => dispatch(incrment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(increment2())}>+</button>
    </div>
  );
};

export default App;
