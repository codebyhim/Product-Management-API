import React from "react";

function Product(props) {
//   console.log(props);
  return (
    <tr>
      <td>{props.d.id}</td>
      <td>{props.d.name}</td>
      <td>{props.d.price}</td>
      <td>{props.d.quantity}</td>
    </tr>
  );
}

export default Product;