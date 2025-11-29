import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router";

const HomeLayout = () => {
  return (
    <div className="bg-[#efd8ed]">
      <title>Home-Layout</title>
      <Navbar></Navbar>
      <main className=" md:w-11/12 mx-auto ">
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </div>
  );
};

export default HomeLayout;
