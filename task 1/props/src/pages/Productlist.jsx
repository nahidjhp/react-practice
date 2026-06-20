import Productcard from "../component/Productcard";


const Productlist = () => {

    const products = [
           
        {id:1,
        name:"phone",
        price:"$1000",
        description: "samsung"},

        {id:2,
        name:"laptop",
        price:"$2000",
        description: "dell laptop"},

        {id:3,
        name:"headphone",
        price:"$100",
        description: "wireless",}
    ];
     

        return (
            <div className="bg-blue-100 p-8 w-full h-[100vh]">
                 <h2 className = "text-2xl font-bold mb-4">product list</h2>

                 <div className="grid grid-cols-2 gap-2 ">
                 {products.map((product)=> (
                 <Productcard
                     key={product.id}
                     name={product.name}
                     price={product.price}
                     description={product.description}

                    />
                 ))}
                  </div>
            </div>

        );
};

export default Productlist;