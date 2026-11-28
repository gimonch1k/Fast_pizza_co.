import { useDispatch } from "react-redux";

import Button from "../../ui/Button";

import { decreaseItemQuatity, increaseItemQuatity } from "./cartSlice";

export default function UpdateItemQuantity({ pizzaId, currentQuantity }) {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center gap-1 md:gap-3">
      <Button type="round" onClick={() => dispatch(decreaseItemQuatity(pizzaId))}>
        -
      </Button>
      <p className="text-sm font-semibold">{currentQuantity}</p>
      <Button type="round" onClick={() => dispatch(increaseItemQuatity(pizzaId))}>
        +
      </Button>
    </div>
  );
}
