import { lazy, Suspense } from "react";
import "./App.css";

const Character2D = lazy(() => import("./components/Character2D"));
const MainContainer = lazy(() => import("./components/MainContainer"));
import { LoadingProvider } from "./context/LoadingProvider";

const App = () => {
  return (
    <>
      <LoadingProvider>
        <Suspense fallback={<div>Loading...</div>}>
          <MainContainer>
            <Suspense fallback={<div>Loading Character...</div>}>
              <Character2D />
            </Suspense>
          </MainContainer>
        </Suspense>
      </LoadingProvider>
    </>
  );
};

export default App;
