

const Productcard = ({name,description,price}) => {
     return (
         <div>
             <h2>{name}</h2>
             <p>{description}</p>
             <span>{price}</span>
         </div>
     );
};


export default Productcard;