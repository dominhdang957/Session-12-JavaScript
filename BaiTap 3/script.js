const phoneList = [
    { id: 1, name: "Galaxy S23", price: 22000000, quantity: 5, company: "Samsung" },
    { id: 2, name: "iPhone 14", price: 25000000, quantity: 4, company: "Apple" },
    { id: 3, name: "Xiaomi 13", price: 15000000, quantity: 8, company: "Xiaomi" },
    { id: 4, name: "Galaxy A54", price: 9000000, quantity: 10, company: "Samsung" },
    { id: 5, name: "iPhone 12", price: 18000000, quantity: 6, company: "Apple" }
];

const cartList = [];

let menuOption = 0;

do {
    menuOption = Number(prompt(`
    ===== QUẢN LÝ CỬA HÀNG ĐIỆN THOẠI =====
    1. Hiển thị điện thoại theo hãng
    2. Thêm điện thoại mới
    3. Tìm kiếm điện thoại theo id hoặc tên
    4. Mua điện thoại
    5. Thanh toán giỏ hàng
    6. Sắp xếp điện thoại theo giá
    7. Hiển thị tổng giá trị điện thoại trong kho
    8. Hiển thị tổng số lượng điện thoại theo hãng
    9. Thoát
    Nhập lựa chọn:
    `));

    switch (menuOption) {
        case 1: {
            let companyName = prompt("Nhập hãng (Samsung / Apple / Xiaomi) hoặc 'all'");
            let filteredPhones =
                companyName === "all"
                    ? phoneList
                    : phoneList.filter(phone => phone.company === companyName);

            if (filteredPhones.length === 0) {
                alert("Không có điện thoại của hãng này");
            } else {
                filteredPhones.forEach(phone => {
                    console.log(`
                    ID: ${phone.id}
                    Name: ${phone.name}
                    Price: ${phone.price}
                    Quantity: ${phone.quantity}
                    Company: ${phone.company}
                    `);
                });
            }
            break;
        }

        case 2: {
            let phoneName = prompt("Nhập tên điện thoại");
            let phonePrice = Number(prompt("Nhập giá"));
            let phoneQuantity = Number(prompt("Nhập số lượng"));
            let phoneCompany = prompt("Nhập hãng");

            if (isNaN(phonePrice) || isNaN(phoneQuantity)) {
                alert("Giá và số lượng phải là số");
                break;
            }

            let newPhone = {
                id: phoneList.length + 1,
                name: phoneName,
                price: phonePrice,
                quantity: phoneQuantity,
                company: phoneCompany
            };

            phoneList.push(newPhone);
            alert("Thêm điện thoại thành công");
            break;
        }

        case 3: {
            let searchValue = prompt("Nhập id hoặc tên điện thoại");
            let foundPhone = phoneList.find(phone =>
                phone.id === Number(searchValue) || phone.name === searchValue
            );

            if (!foundPhone) {
                alert("Không tìm thấy điện thoại");
            } else {
                console.log(foundPhone);
            }
            break;
        }

        case 4: {
            let buyPhoneId = Number(prompt("Nhập id điện thoại cần mua"));
            let selectedPhone = phoneList.find(phone => phone.id === buyPhoneId);

            if (!selectedPhone) {
                alert("Không có điện thoại này");
                break;
            }

            let buyQuantity = Number(prompt("Nhập số lượng mua"));

            if (buyQuantity > selectedPhone.quantity) {
                alert("Không đủ số lượng trong kho");
                break;
            }

            selectedPhone.quantity -= buyQuantity;

            let cartItem = {
                id: selectedPhone.id,
                name: selectedPhone.name,
                quantity: buyQuantity,
                totalPrice: buyQuantity * selectedPhone.price
            };

            cartList.push(cartItem);
            alert("Mua điện thoại thành công");
            break;
        }

        case 5: {
            let totalPayment = cartList.reduce(
                (total, item) => total + item.totalPrice,
                0
            );

            alert(`Thanh toán thành công\nTổng tiền: ${totalPayment} VND`);
            cartList.length = 0;
            break;
        }

        case 6: {
            let sortOption = Number(prompt("1. Giá tăng dần\n2. Giá giảm dần"));

            phoneList.sort((a, b) =>
                sortOption === 1 ? a.price - b.price : b.price - a.price
            );

            console.log(phoneList);
            break;
        }

        case 7: {
            let totalStockValue = phoneList.reduce(
                (total, phone) => total + phone.price * phone.quantity,
                0
            );

            console.log(`Tổng giá trị điện thoại trong kho: ${totalStockValue} VND`);
            break;
        }

        case 8: {
            let companyQuantityMap = {};

            phoneList.forEach(phone => {
                if (!companyQuantityMap[phone.company]) {
                    companyQuantityMap[phone.company] = 0;
                }
                companyQuantityMap[phone.company] += phone.quantity;
            });

            console.log(companyQuantityMap);
            break;
        }

        case 9:
            alert("Thoát chương trình");
            break;

        default:
            alert("Lựa chọn không hợp lệ");
    }
} while (menuOption !== 9);
