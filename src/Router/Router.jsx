import { createBrowserRouter } from "react-router";
import MainLayout from "../LayOuts/MainLayout";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import ErrorLayout from "../LayOuts/ErrorLayout";
import ExploreGardeners from "../Pages/ExploreGardener/ExploreGardeners";
import BrowseTips from "../Pages/BrowseTips/BrowseTips";
import ShareATip from "../Pages/ShareATip/ShareATip";
import MyTips from "../Pages/MyTips/MyTips";
import AuthLayout from "../LayOuts/AuthLayout";
import Login from "../Pages/LoginPage/Login";
import Register from "../Pages/RegisterPage/Register";
import Loading from "../Pages/Loading/Loading";
import TipDetails from "../Pages/tipDetails/TipDetails";
import PrivateRoutes from "../Provider/PrivateRoutes";
import GardenersDetails from "../Pages/GardenersDetails/GardenersDetails";
import UpdateTip from "../Pages/updateTip/UpdateTip";

export const Router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        path: "/",
        element: <Home></Home>,
        hydrateFallbackElement: <Loading></Loading>,
        loader: () => fetch("../StoryData.json"),
      },
      {
        path: "/exploreGardeners",
        element: <ExploreGardeners></ExploreGardeners>,
      },
      {
        path: "/gardener/:id",
        element: (
          <PrivateRoutes>
            <GardenersDetails></GardenersDetails>
          </PrivateRoutes>
        ),
      },

      {
        path: "/browse-tips",
        element: <BrowseTips></BrowseTips>,
      },
      {
        path: "/share-a-tip",
        element: (
          <PrivateRoutes>
            <ShareATip></ShareATip>
          </PrivateRoutes>
        ),
      },
      {
        path: "/my-tips",
        element: (
          <PrivateRoutes>
            <MyTips></MyTips>
          </PrivateRoutes>
        ),
      },
      {
        path: "/tips/:id",
        element: (
          <PrivateRoutes>
            <TipDetails></TipDetails>
          </PrivateRoutes>
        ),
      },   {
        path: "/update-tip/:id",
        element: (
          <PrivateRoutes>
            <UpdateTip></UpdateTip>
          </PrivateRoutes>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/auth/Login",
        element: <Login></Login>,
      },
      {
        path: "/auth/register",
        element: <Register></Register>,
      },
    ],
  },
  {
    path: "/",
    element: <ErrorLayout></ErrorLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "*",
        element: <ErrorPage></ErrorPage>,
      },
    ],
  },
]);
