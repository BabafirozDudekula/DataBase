use ('ecommerce');
//  to view the data 
// db.orders.find();
// syntax : db.collection_name.method();
// query2
// db.products.find(
//     {
//         category:"Electronics"

//     }
// );

// query 3 
// operators are : gt,lt,ge,le
// db.products.find({
//     price:{
//         $lt :20

//     }
// });

// query 4
// db.products.find({$and : [
//     {
//         category:"Home"    
//     },
//     {
//         price:{
//             $lt:20
//         }
//     }]}
//     );

//query 5
// projection of the data
// db.products.find({
//     price:
//     {
//         $lt :20

//     }},
//     {
//         _id: 0,
//         name:1,
//         stock:1
//     }
// );


// query 6
// sorting
// db.products.find({price:{$lt:20}}).sort({price : -1});

// query 7
// limit() function used (projection + sorting)
// db.products.find({
//     price:
//     {
//         $gt :0

//     }},
//     {
//         _id: 0,
//         name:1,
//         stock:1,
//         price:1
//     }
// )
// .sort({price : -1})
// .limit(4)
// .skip(2);




