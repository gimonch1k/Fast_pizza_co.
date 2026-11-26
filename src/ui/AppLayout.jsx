import { Outlet, useNavigation } from "react-router";

import Header from "./Header";
import CartOverview from "../features/cart/CartOverview";
import Spinner from "./Spinner";

export default function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto]">
      {isLoading && <Spinner />}

      <Header />

      <div className="overflow-y-auto">
        <main className="mx-auto my-10 max-w-3xl">
          <Outlet />
        </main>
      </div>

      <CartOverview />
    </div>
  );
}
