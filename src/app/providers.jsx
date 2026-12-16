import { Provider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";

import store from "./store";
import queryClient from "../lib/thirdParty/queryClient";

function Providers({ children }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Provider>
  );
}

export default Providers;
