import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <header>
        <h1>Retailkart Header</h1>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <p>Retailkart Footer</p>
      </footer>
    </>
  );
}

export default MainLayout;
