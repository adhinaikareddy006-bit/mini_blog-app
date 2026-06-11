import {
  Routes,
  Route,
} from "react-router-dom";

import Home from "./home";
import Details from "./details";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/post/:id"
        element={<Details />}
      />
    </Routes>
  );
}

export default App;