import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import ParentPdf from "./components/ParentPdf";
import About from "./components/About";
import Layout from "./components/Layout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/parent", element: <ParentPdf /> },
      { path: "/parent/:folderName", element: <ParentPdf /> },
      { path: "/about", element: <About /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
