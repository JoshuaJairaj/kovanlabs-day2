import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "./assets/components/SearchBar";

interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(response.data);
        setFilteredUsers(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching users:", error);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSearch = (query: string) => {
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredUsers(results);
  };

  if (loading) {
    return <p className="text-center mt-10 text-lg">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-5 border">
      <h1 className="text-3xl font-bold text-center mb-6">User Directory</h1>
      <SearchBar onSearch={handleSearch} />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {filteredUsers.map((user) => (
          <div key={user.id} className="bg-white p-4 rounded-lg shadow-md hover:bg-gray-300 transition duration-200 ease-in-out hover:cursor-pointer">
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-600">@{user.username}</p>
            <p className="text-gray-500">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
