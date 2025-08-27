import React from "react";
const User = (props) => {
    // console.warn(props);
    // const { name, age } = props.data;

  const { data } = props
  return (
    <div>
      <h2>User Component</h2>
          <h3>{data.name}</h3>
          <p>Age: {data.age}</p>
    </div>
  );
}

export default User;