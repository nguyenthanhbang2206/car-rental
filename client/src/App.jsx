import React, { useContext, useState } from "react";
import Navbar from "./components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import CarDetails from "./pages/CarDetails";
import Cars from "./pages/Cars";
import MyBooking from "./pages/MyBooking";
import Footer from "./components/Footer";
import Layout from "./pages/owner/Layout";
import Dashboard from "./pages/owner/Dashboard";
import AddCar from "./pages/owner/AddCar";
import ManageCars from "./pages/owner/ManageCars";
import ManageBooking from "./pages/owner/ManageBooking";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import { AppContext } from "./context/AppContext";
const App = () => {
  const {setShowLogin, showLogin} = useContext(AppContext)
  const isOwnerPath = useLocation().pathname.startsWith("/owner");
  return (
    <>
      <ToastContainer></ToastContainer>
      {showLogin && <Login></Login>}

      {!isOwnerPath && <Navbar></Navbar>}
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route
          path="/car-details/:id"
          element={<CarDetails></CarDetails>}
        ></Route>
        <Route path="/cars" element={<Cars></Cars>}></Route>
        <Route path="/my-bookings" element={<MyBooking></MyBooking>}></Route>
        <Route path="/owner" element={<Layout></Layout>}>
          <Route index element={<Dashboard></Dashboard>}></Route>
          <Route path="add-car" element={<AddCar></AddCar>}></Route>
          <Route path="manage-cars" element={<ManageCars></ManageCars>}></Route>
          <Route
            path="manage-bookings"
            element={<ManageBooking></ManageBooking>}
          ></Route>
        </Route>
      </Routes>

      {!isOwnerPath && <Footer></Footer>}
    </>
  );
};

export default App;
