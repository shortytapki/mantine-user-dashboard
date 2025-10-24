import { Routes, Route } from "react-router-dom";

import { UsersList } from "~/modules/UserList";
import { UserDetail } from "~/modules/UserDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<UsersList />} />
      <Route path="/users/:id" element={<UserDetail />} />
    </Routes>
  );
}

export default App;
