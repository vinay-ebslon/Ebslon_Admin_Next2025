import { Outlet } from "react-router-dom";
import Sidebar from "../_components/Sidebar";
import Header from "../_components/Header";
// import Header from "../_components/Header/Header";
// import Sidebar from "../_components/Sidebar/Sidebar";

function Layout() {
  return (
    <div className="min-h-screen bg-[#F4F4F4] overflow-hidden">
      <main>
        <div className="flex">
          <div className="w-[18rem] fixed top-0 left-0 h-screen bg-primarycolor shadow-sm">
            <div className="h-full mr-3 ">
              <Sidebar />
            </div>
          </div>
          <div className="ml-72 flex-1 min-h-screen overflow-hidden">
            <div className="sticky top-0 z-10">
              <Header />
            </div>
            <div className="custom-scrollbar overflow-y-auto h-full p-9">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Layout;
