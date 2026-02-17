"use client";

import { Provider } from "react-redux";
import { ReactNode, useRef } from "react";
import { Bounce, ToastContainer } from "react-toastify";

import { AppStore, createStore, PreloadedState } from "@/store/store";

type providersProps = {
  children: React.ReactNode;
  preloadedState: PreloadedState
};
export default function Providers({ children , preloadedState}: providersProps) {
  const storeRef = useRef<null|AppStore>(null)
  if (!storeRef.current){
    storeRef.current = createStore(preloadedState)
  }
  const store = createStore(preloadedState);
  return (
    <>
      <Provider store={storeRef.current}>
        {children}
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
      </Provider>
    </>
  );
}
