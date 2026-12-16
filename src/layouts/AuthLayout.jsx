import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <main>
      <header>
        <h1>RetailKart</h1>
      </header>

      <section>
        <Outlet />
      </section>
    </main>
  );
}

export default AuthLayout;
