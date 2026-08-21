import React from 'react'

const Mens = ({ md }) => {
  return (
    <div>
      <div className="mens-container">
        <h1>Mens wear</h1>
        <div className="cards">
          {md.map((ele, i) => {
           let { id, title, description, img, category, price } = ele;
            return (
              <div className="card" key={i}>
                <h5>{id}</h5>
                <h1>{title}</h1>
                <img src={img} alt="img loading..." />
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
export default Mens;