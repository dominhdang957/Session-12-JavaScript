const products = [
    {
        id: 1,
        name: "mèn mén",
        price: 20000,
        quantity: 20,
        category: "món ăn dân tộc Mông",
    },
    {
        id: 2,
        name: "mứt",
        price: 80000,
        quantity: 21,
        category: "món ăn dân tộc Kinh",
    },
    {
        id: 3,
        name: "cơm lam",
        price: 40000,
        quantity: 15,
        category: "món ăn dân tộc Mông",
    },
    {
        id: 4,
        name: "bánh đậu xanh",
        price: 60000,
        quantity: 30,
        category: "món ăn dân tộc Kinh",
    },
    {
        id: 5,
        name: "bánh chưng",
        price: 70000,
        quantity: 18,
        category: "món ăn dân tộc Kinh",
    },
    {
        id: 6,
        name: "thắng cố",
        price: 120000,
        quantity: 10,
        category: "món ăn dân tộc Mông",
    }
];

let cart = [];
let choice = 0;


do {

    choice = Number(prompt(
        `====> Menu Sản phẩm <====
        1. Hiển thị danh sách sản phẩm.
        2. Chọn sản phẩm để mua.
        3. Sắp xếp các sản phẩm trong giỏ hàng theo giá.
        4. Tính số tiền thanh toán trong giỏ hàng.
        5. Thoát.
        Mời bạn nhập lựa chọn...
        `
    ))

    switch(choice) {
        case 1: {
            products.forEach (product => {
                console.log(
                    `
                    ======> Sản Phẩm <=====
                    ID:   ${product.id}
                    Name: ${product.name}
                    Price: ${product.price}
                    Quantity: ${product.quantity}
                    Catorogy: ${product.category}
                    `
                )
            })
            break
        }
        case 2: {
            let paidProductbyId = Number(prompt("Nhập ID sản phẩm bạn muốn mua"))
            if (isNaN(paidProductbyId)) {
                alert("ID bạn nhập phải là số");
                break;
            }
            let paidProduct = products.findIndex(product => {
                return product.id === paidProductbyId
            })
            if (paidProduct === -1 ) {
                alert("Sản phẩm không có trong cửa hàng...")
            }else {
                alert( 
                    `
                    ======> Sản Phẩm <=====
                    ID:   ${products[paidProduct].id}
                    Name: ${products[paidProduct].name}
                    Price: ${products[paidProduct].price}
                    Quantity: ${products[paidProduct].quantity}
                    Catorogy: ${products[paidProduct].category}
                    `
                )
                let canQuantitypaid = Number(prompt("Nhập số lượng bạn muốn mua"))
                if (products[paidProduct].quantity < canQuantitypaid || products[paidProduct].quantity === 0 ) {
                    alert("Số lượng sản phẩm trong cửa hàng không đủ")
                }else {
                    products[paidProduct].quantity -= canQuantitypaid
                    alert(`Bạn đã mua sản phẩm [${products[paidProduct].name}] thành công......`);
                    let totalPrice = products[paidProduct].price * products[paidProduct].quantity;
                    let backbag =
                    {
                        id: products[paidProduct].id,
                        name: products[paidProduct].name,
                        price: products[paidProduct].price,
                        quantity: canQuantitypaid,
                        category: products[paidProduct].category,
                        total : totalPrice,
                    } 
                    cart.push(backbag) 
                }
            }
            break;
        }
        case 3 : {
            let sortProducts = products.sort((a,b) => a.price - b.price)
            let choice = Number(prompt(
                `
                1. Sắp xếp sản phẩm theo giá tăng dần.
                2. Sắp xếp sản phẩm theo giá giảm dần.
                3. Thoát.
                `
            ))
            switch(choice) {
                case 1: {
                   sortProducts.forEach(sortProduct => {
                     console.log(
                        `
                        ===> Sản phẩm được sắp xếp tăng dần <====
                        ID: ${sortProduct.id}
                        Name: ${sortProduct.name}
                        Quantity: ${sortProduct.quantity}
                        Price: ${sortProduct.price}
                        Category: ${sortProduct.category}
                        `)
                   })
                        break;
                }
                case 2: {
                    sortProducts.reverse()
                    sortProducts.forEach(sortProduct => {
                     console.log(
                        `
                        ===> Sản phẩm được sắp xếp giảm dần <====
                        ID: ${sortProduct.id}
                        Name: ${sortProduct.name}
                        Quantity: ${sortProduct.quantity}
                        Price: ${sortProduct.price}
                        Category: ${sortProduct.category}
                        `)
                   })
                        break;
                }
                case 3: {
                        alert("Thoát chương trình....")
                        break
                }
            }
        }
        case 4 : {
            let sumPricecart = cart.reduce((accurmulate,currentvalue) => {
                return accurmulate.total + currentvalue.total
            })
            alert(`Tổng số tiền bạn cần thanh toán là: ${sumPricecart}`)
            break;
        }
        case 5: {
            alert("Thoát chương trình...................");
            break;
        }
        
    }
}while (choice !== 5);