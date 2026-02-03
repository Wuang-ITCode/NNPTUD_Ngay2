//  Khai báo constructor function Product để tạo đối tượng sản phẩm
let Product = function (id, name, price, quantity, category, isAvailable) {
    this.id = id;                     // Mã sản phẩm
    this.name = name;                 // Tên sản phẩm
    this.price = price;               // Giá sản phẩm
    this.quantity = quantity;         // Số lượng tồn kho
    this.category = category;         // Danh mục
    this.isAvailable = isAvailable;   // Trạng thái bán

    //Kiểm tra sản phẩm còn hàng hay không
    this.isInStock = function () {
        return this.quantity > 0;
    };

    // Tính giá trị kho của sản phẩm
    this.getStockValue = function () {
        return this.price * this.quantity;
    };
};

//  Khởi tạo mảng products gồm ít nhất 6 sản phẩm, thuộc tính tối thiểu 2 danh mục khác nhau
let products = [];

products.push(new Product(1, "iPhone 15", 35000000, 5, "Electronics", true));
products.push(new Product(2, "Samsung Galaxy S24", 28000000, 0, "Electronics", true));
products.push(new Product(3, "Apple Watch", 12000000, 10, "Accessories", true));
products.push(new Product(4, "AirPods Pro", 6000000, 3, "Accessories", true));
products.push(new Product(5, "Laptop Dell", 25000000, 7, "Electronics", false));
products.push(new Product(6, "Chuột Logitech", 800000, 20, "Accessories", true));

console.log("Danh sách sản phẩm:", products);

// Tạo mảng mới chỉ chứa name và price của mỗi sản phẩm
let productNamesAndPrices = products.map(function (product) {
    return {
        name: product.name,
        price: product.price
    };
});
console.log("Tên & giá sản phẩm:", productNamesAndPrices);

// Lọc sản phẩm còn hàng trong kho (quantity > 0)
let inStockProducts = products.filter(function (product) {
    return product.quantity > 0;
});
console.log("Sản phẩm còn hàng:", inStockProducts);

//  Kiểm tra xem có ít nhất 1 sản phẩm có giá > 30.000.000
let hasExpensiveProduct = products.some(function (product) {
    return product.price > 30000000;
});
console.log("Có sản phẩm > 30 triệu không?", hasExpensiveProduct);

//  Kiểm tra tất cả sản phẩm danh mục "Accessories" có đang được bán (isAvailable === true)
let accessoriesAvailable = products
    .filter(product => product.category === "Accessories")
    .every(product => product.isAvailable === true);

console.log("Tất cả Accessories đang bán?", accessoriesAvailable);

//  Tính tổng giá trị kho hàng. Giá trị kho = price * quantity
let totalStockValue = products.reduce(function (total, product) {
    return total + product.getStockValue();
}, 0);
console.log("Tổng giá trị kho:", totalStockValue);

//  Dùng for...of duyệt mảng products và in ra: Tên sản phẩm - Danh mục - Trạng thái
for (const product of products) {
    let status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${status}`);
}

//  Dùng for...in in ra: tên thuộc tính và giá trị tương ứng
console.log("Chi tiết thuộc tính sản phẩm đầu tiên:");
for (const key in products[0]) {
    console.log(key + ":", products[0][key]);
}

//  Lấy danh sách tên các sản phẩm đang bán và còn hàng
let sellingAndInStockProducts = products
    .filter(product => product.isAvailable && product.quantity > 0)
    .map(product => product.name);

console.log("Sản phẩm đang bán & còn hàng:", sellingAndInStockProducts);
