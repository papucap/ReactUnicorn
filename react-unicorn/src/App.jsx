import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import TodoList from "./components/todoList/TodoList.jsx";
import bg1 from "./assets/list1.png";
import bg2 from "./assets/list2.png";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <body>
        <h1 className="text-center mt-5" style={{ fontWeight: "800" }}>
          🍃LIST🍀
        </h1>

        <div
          style={{
            minHeight: "100vh",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <img
            src={bg2}
            style={{
              position: "fixed",
              bottom: 100,
              left: 0,
              width: "700px",
              opacity: 0.85,
              zIndex: 0,
            }}
          />

          <img
            src={bg1}
            style={{
              position: "fixed",
              top: 100,
              right: 0,
              width: "700px",
              opacity: 0.85,
              zIndex: 0,
            }}
          />

          <div style={{ position: "relative", zIndex: 1 }}>
            <div className="container">
              <div
                className="row"
                style={{ rowGap: "200px", marginBottom: "200px" }}
              >
                <div className="col-6">
                  <TodoList />
                </div>
                <div className="col-6">
                  <TodoList />
                </div>
                <div className="col-6">
                  <TodoList />
                </div>
                <div className="col-6">
                  <TodoList />
                </div>
              </div>
            </div>
          </div>
        </div>
      </body>


      <footer style={{ height: "100px" }}>
        <Footer />
      </footer>
    </>
  );
}

export default App;
