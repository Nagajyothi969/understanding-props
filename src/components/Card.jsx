import React from "react";

const Card = (props) => {
  console.log(props);
  
  return (
    <div className="App">
      <div className="profile-picture">
        {/* <img src="https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmlsZSUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D&w=1000&q=80" alt="Profile" /> */}
        <img src={props.img} alt="Profile" />
      <h1>{props.user},{props.age}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, quas?</p>
      <button>View profile</button>
    </div>
    </div>
    
  )
}

export default Card;