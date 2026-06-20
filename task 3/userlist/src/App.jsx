import Userlist from "./component/Userlist";

function App() {
  const users = [
    { name: "sara", age: 20, city: "kerman" },
    { name: "mary", age: 23, city: "yazd" },
    { name: "nima", age: 32, city: "tehran" },
    { name: "mamad", age: 33, city: "esfahan" }
  ];

  return <Userlist users={users} />;
}

export default App;
