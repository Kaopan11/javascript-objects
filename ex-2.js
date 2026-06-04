// Exercise #2 Product

const product = {
  name: "Xiaomi Air Purifier",
  price: 4000,
  ratings: 2.5,
  photo: null,
};
let socialMediaShare = "facebookShare";
// Start code here
// Reassign value in Object
product.ratings = 4.5;
product.photo = "https://i01.appmifile.com/webfile/globalimg/products/pc/mi-air-purifier-3H/replace_03.jpg"
product.price = 6000;

// create key value pair
product.code = "IT0101010";

// Remove Key-Value Pair From Object
delete product.ratings;

// Reassign value in Object
// Use Bracket Notaion
/* 
สิ่งที่ computer ทำคือ จะแปลง variable เป็นคำว่า "facebookShare"
แล้วสร้าง Key ชื่อ facebookShare ที่มี Value เป็น 45.5 
*/
product[socialMediaShare] = 45.5;

console.log(product);