import { useSelector } from "react-redux";

import CreateUser from "../features/user/CreateUser";
import Button from "./Button";

function Home() {
  const { username } = useSelector((store) => store.user);

  return (
    <div className="px-4 text-center">
      <h1 className="mb-8 text-xl font-semibold text-stone-700 md:text-3xl">
        The best pizza.
        <br />
        <span className="text-yellow-500">Straight out of the oven, straight to you.</span>
      </h1>

      {username ? (
        <Button to="menu" type="primary">
          Open the Menu
        </Button>
      ) : (
        <CreateUser />
      )}
    </div>
  );
}

export default Home;
