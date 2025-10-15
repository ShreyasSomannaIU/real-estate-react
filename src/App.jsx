import React from "react";
import Footer from "./Components/Footer";
import { ToastContainer } from "react-toastify";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Suspense } from "react";
import Dummycard from "./Components/Dummycard";

const App = () => {
  const Load = React.lazy(() => import("./Components/Navbar"));
  const Load1 = React.lazy(() => import("./Components/Hero"));
  const Load2 = React.lazy(() => import("./Components/About1"));
  const Load3 = React.lazy(() => import("./Components/MostPopularPlaces"));

  return (
    <div className="m-0 p-0 box-border">
      <ToastContainer />
      <Suspense fallback={<h3>LOADING</h3>}>
        <Load />
      </Suspense>
      <Suspense fallback={<h3>LOADING</h3>}>
        <Load1 />
      </Suspense>
      <Suspense fallback={<h3>LOADING</h3>}>
        <Load2 />
      </Suspense>
      <Suspense fallback={<h3>LOADING</h3>}>
        <Load3 />
      </Suspense>

      <Dummycard />
      <Footer />
    </div>
  );
};

export default App;
