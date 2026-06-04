// Exercise #3 Debugging

// Start coding here
const employee = {
  name: "John Doe",
  age: 18,
  address: {
    street: "123 Main Street",
    city: "Cityville",
    states: "Stateville",
    country: "Countryland",
    postalCode: "12345",
  },
};

console.log("Employee Name: " + employee.name);
console.log("Employee Age: " + employee.age);
console.log(
  "Employee Address: " +
    employee.address.street +
    ", " +
    employee.address.city +
    ", " +
    employee.address.states +
    ", " +
    employee.address.country +
    " " +
    employee.address.postalCode
);

/* สิ่งที่ผิดมีอยู่ 3 line คือ
1. line ที่ 16 -> ส่วน employee.name ที่มีเติม s ต่อท้าย
2. line ที่ 24 -> ส่วน .states ที่ไม่ได้เติม s ต่อท้าย
3. line ที่ 28 -> ส่วน .address ที่ไม่ได้เติมตัว d อีกตัวเข้าไป
*/
