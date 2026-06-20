import { Fragment } from "react";

const Userlist = ({ users }) => {
  return (
    <div className="bg-blue-50 p-8">
      <h2>user list</h2>

      <div className="grid grid-cols-3 font-bold">
        <span>Name</span>
        <span>Age</span>
        <span>City</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {users.map((user, index) => (
          <Fragment key={index}>
            <span>{user.name}</span>
            <span>{user.age}</span>
            <span>{user.city}</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default Userlist;