import React from "react";
import Layout from "./components/layout/Layout";
import { Provider } from "react-redux";
import store from "./store/store";
import "./sass/style.scss";

function App() {
  return (
    <Provider store={store}>
      <Layout />
    </Provider>
  );
}

export default App;
