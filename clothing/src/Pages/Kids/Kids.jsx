import React from 'react'
import kidsDress from '../../Data/KidsData/Kids';

const Kids = ({ kd }) => {
  return (
    <div>
      <div className="kids-container">
        <h1>Kids wear</h1>
        <div className="cards">
          {kd.map((ele, i) => {
            return (
              <div className="card" key={i}>
                <h5>{ele.id}</h5>
                <h1>{ele.title}</h1>
                <img src={ele.img} alt="img loading..." />
                <h3>{ele.category}</h3>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Minima placeat odio porro velit.
                </p>
                <h3>{ele.price}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Kids;