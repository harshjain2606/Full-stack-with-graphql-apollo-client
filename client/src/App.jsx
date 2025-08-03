// App.jsx
import { useQuery,useMutation, gql } from  "@apollo/client";
import "./App.css";

// GraphQL query
const GET_USERS = gql`
  query GetUsers {
    getUsers {
      id
      name
      age
      isMarried
    }
  }
`;

function App() {
  const { data, error, loading } = useQuery(GET_USERS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <>
      <h1>Users</h1>
      <div>
        {" "}
        {data.getUsers.map((User) => (
          <div >
            <p>Name: {User.name}</p>
            <p>Age: {User.age}</p>
            <p>Is this user married: {User.isMarried ? "Yes" : "No"}</p>
          </div>
        ))}{" "}
      </div>
       

    </>
  );
}

export default App;
