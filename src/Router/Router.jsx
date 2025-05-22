import { createBrowserRouter } from "react-router";
import MainLayout from "../LayOuts/MainLayout";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import ErrorLayout from "../LayOuts/ErrorLayout";
import ExploreGardeners from "../Pages/ExploreGardener/ExploreGardeners";
import BrowseTips from "../Pages/BrowseTips/BrowseTips";
import ShareATip from "../Pages/ShareATip/ShareATip";
import MyTips from "../Pages/MyTips/MyTips";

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
        hydrateFallbackElement: <p>loading</p>,
        loader: () => fetch("../StoryData.json"),
      },
      {
        path: "/exploreGardeners",
        element: <ExploreGardeners></ExploreGardeners>,
      },
      {
        path: "/browse-tips",
        element: <BrowseTips></BrowseTips>,
      },
      {
        path: "/share-a-tip",
        element: <ShareATip></ShareATip>,
      },
      {
        path: "/my-tips",
        element: <MyTips></MyTips>,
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
