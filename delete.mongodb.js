use ('ecommerce');
//  deleteOne () -> delets one 
// db.orders.deleteMany(
//     {
//         status :"Delivered"
//     }
// );
db.products.deleteMany(
    {
        price :
        {
            $lt: 20        
        }
});