import { useQuery,useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";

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

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      id
      age
      name
      isMarried
    }
  }
`;

function App() {
  const { data: getUserData, error: getUserError, loading: getUserLoading } = useQuery(GET_USERS);

  const { data: getUserDataById, error: getUserDataByIdError, loading: getUserDataByIdLoading } = useQuery(GET_USER_BY_ID, {
    variables: { id: "2" } 
  });

  if (getUserError) {
    return <h1>Error: {getUserError.message}</h1>;
  }

  if (getUserLoading) return <h1>Loading...</h1>;

  if (getUserDataByIdError) {
    return <h1>Error: {getUserDataByIdError.message}</h1>;
  }

  if (getUserDataByIdLoading) return <h1>Loading...</h1>;

  return (
    <>
      <h1>GraphQL</h1>
      
      <h3>ALL USERS</h3>
      {getUserData?.getUsers?.map((user) => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Age: {user.age ? user.age : "no age"}</p>
          <p>Married: {user.isMarried ? "Yes" : "No"}</p>
          <hr />
        </div>
      ))}

      <br />
      
      <h3>USER BY ID</h3>
      {getUserDataById?.getUserById && (
        <div>
          <p>Name: {getUserDataById.getUserById.name}</p>
          <p>Age: {getUserDataById.getUserById.age ? getUserDataById.getUserById.age : "no age"}</p>
          <p>Married: {getUserDataById.getUserById.isMarried ? "Yes" : "No"}</p>
        </div>
      )}
    </>
  );
}

export default App;