import React from "react";
import Navbar from "../../Components/Navbar";
import { Outlet, useNavigation } from "react-router-dom";
import Footer from "../../Components/Footer";
import Spinner from "../../Components/Spinner";

const Root = () => {
  const navigation = useNavigation();
  const loading = navigation.state === "loading";

  return (
    <>
      <Navbar />
      {loading ? <Spinner></Spinner> : <Outlet />}
      <Footer />
    </>
  );
};

export default Root;
