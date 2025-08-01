import { Outlet } from "react-router";
import SidebarMenu from "./components/SidebarMenu";

const App = () => {
  return (
    <div>
      {/* this is for left side bar  */}
      <div className="flex h-screen">
        <SidebarMenu />
        <div className="w-full">
          <main className="w-full">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
