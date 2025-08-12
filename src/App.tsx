// import UserCRUD from "./components/UserCRUD";
// import UserList from "./components/user/UserList";
// import AddUser from "./components/user/AddUser";
// import { useState } from "react";
// import UserDetails from "./components/axiosUser/UserDetails";

import UserList from "./components/axiosUser/UserList";
import AddUser from "./components/axiosUser/AddUser";
import { useState } from "react";
import UserDetails from "./components/axiosUser/UserDetails";
function App() {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);

  // helper to notify children to refetch user lists
  const triggerRefresh = () => setRefreshKey((k) => k + 1);

  return (
    <>
      {/* AXIOS CODE */}

      <div className="min-h-screen p-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left column: add user + list */}
          <div className="md:col-span-2 space-y-6">
            <AddUser onCreated={triggerRefresh} />
            <UserList
              onSelectUser={setSelectedUserId}
              refreshKey={refreshKey}
            />
          </div>

          {/* Right column: details */}
          <div>
            <UserDetails
              userId={selectedUserId}
              onUpdated={triggerRefresh}
              onClose={() => setSelectedUserId(null)}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
