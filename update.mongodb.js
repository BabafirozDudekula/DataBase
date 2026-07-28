use ('ecommerce');
// inc
// updateOne() -> only one item
// updateMany() -> for many items
// db.products.updateMany(
//     {
//         category:"Electronics"
//     },
//     {
//         $inc: {price:100}
//     }
// );
// set
// db.products.updateMany(
//     {
//         category:"Electronics"
//     },
//     {
//         $set: {stock:80}
//     }
// );
// changing the category name to other
db.products.updateMany(
    {
        category:"Electronics"
    },
    {
        $set: {category:"It peripheral"}
    }
);
// 'inc' is used only for numerical values where as 'set' can be used for multiple types

