import React from 'react'
import womensDress from '../../Data/WomensData/Womens';

const Womens = ({wd}) => {
  return (
    <div>
      <div className="womens-container">
        <h1>Womens wear</h1>
        <div className="cards">
          {wd.map((ele,i)=>{
            let{id,title,description,img,category,price}=ele
            return(
        <div className="card" key={i}>
            <h5>{id}</h5>
            <h1>{title}</h1>
           <img src={img} alt="img loading..."></img>
            <h3>{category}</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima placeat odio porro velit, eius consequuntur quidem ab ut id suscipit!</p>
            <h3>{price}</h3>
          </div>
          );
             })}
        </div>
      </div>
    </div>
  );
};
export default Womens;