import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <h1 className="text-xl font-bold tracking-tight text-blue-600">
          RetailKart
        </h1>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AuthLayout;
