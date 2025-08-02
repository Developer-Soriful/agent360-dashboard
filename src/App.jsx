import { Outlet } from "react-router";
import SidebarMenu from "./components/SidebarMenu";

const App = () => {
  return (
    <div>
      {/* this is for left side bar  */}
      <div className="flex h-screen">
        <div className="hidden lg:block w-1/4 ">
          {/* this is side bar  */}
          <SidebarMenu />
        </div>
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
