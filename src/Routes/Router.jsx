import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Games from "../pages/Games";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ErrorPage from "../Components/ErrorPage";
import AboutUs from "../pages/AboutUs";
import GamesDetails from "../Components/GamesDetails";
import PrivateRouter from "../PrivateRouter/PrivateRouter";
import ForgotPassword from "../Components/ForgotPassword";
import Loading from "../Components/Loading";
import Blog from "../pages/Blog";
import Contact from "../pages/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    hydrateFallbackElement: <Loading></Loading>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
        loader: async () => {
          const res = await fetch("/games.json");
          const data = await res.json();
          return data;
        },
      },
      {
        path: "/games",
        element: <Games></Games>,
        loader: async () => {
          const res = await fetch("/games.json");
          const data = await res.json();
          return data;
        },
      },
      {
        path: "/game-details/:id",
        element: (
          // <PrivateRouter>
          <GamesDetails />
          // </PrivateRouter>
        ),
        loader: async ({ params }) => {
          const res = await fetch("/games.json");
          const games = await res.json();
          return games.find((game) => game.id === params.id);
        },
      },

      {
        path: "/profile",
        element: (
          <PrivateRouter>
            <Profile />
          </PrivateRouter>
        ),
      },
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
    ],
  },
]);
export default router;
