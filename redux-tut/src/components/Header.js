import React from "react";

function Header(props) {
  console.warn("Header", props);
  return (
    <div>
      <h1>Header Component</h1>

      <div className="add-to-cart">
      <span className="cart-count"> {props.cardItems.length} </span>
        <img src="https://media.istockphoto.com/id/1994666187/vector/add-to-cart.jpg?s=1024x1024&w=is&k=20&c=ivgmLxSkDom5Ou5TnIVVlMpp30fCCEAdwyVpKzHtpJI=" alt="Add to Cart" />
      </div>

      

    </div>
  );
}
export default Header;
