const books = [
    {
        id: 1,
        name: "Lập trình JavaScript cơ bản",
        price: 120000,
        quantity: 15,
        category: "Công nghệ",
    },
    {
        id: 2,
        name: "HTML & CSS từ zero",
        price: 100000,
        quantity: 20,
        category: "Công nghệ",
    },
    {
        id: 3,
        name: "Thuật toán căn bản",
        price: 150000,
        quantity: 10,
        category: "Công nghệ",
    },
    {
        id: 4,
        name: "Dế mèn phiêu lưu ký",
        price: 80000,
        quantity: 25,
        category: "Thiếu nhi",
    },
    {
        id: 5,
        name: "Tuổi trẻ đáng giá bao nhiêu",
        price: 90000,
        quantity: 18,
        category: "Kỹ năng sống",
    },
    {
        id: 6,
        name: "Đắc nhân tâm",
        price: 110000,
        quantity: 30,
        category: "Kỹ năng sống",
    },
    {
        id: 7,
        name: "Harry Potter và Hòn đá phù thủy",
        price: 180000,
        quantity: 12,
        category: "Tiểu thuyết",
    },
    {
        id: 8,
        name: "Nhà giả kim",
        price: 95000,
        quantity: 22,
        category: "Tiểu thuyết",
    },
    {
        id: 9,
        name: "Toán tư duy",
        price: 70000,
        quantity: 40,
        category: "Giáo dục",
    },
    {
        id: 10,
        name: "Ngữ văn 12",
        price: 65000,
        quantity: 35,
        category: "Giáo dục",
    }
];



const carts = [];


let choice = 0;
do {
    choice = Number(prompt(
        `
        =======> Menu Quản lý danh sách <=======
        1. Hiển thị danh sách theo thể loại sách.
        2. Thêm sách mới vào kho.
        3. Tìm kiếm sách theo id hoặc tên.
        4. Mua sách.
        5. Sắp xếp sách theo giá.
        6. Tính tổng sách đã mua và in ra tổng tiền trong giỏ hàng.
        7. Hiển thị tổng số lượng sách trong kho.
        8. Thoát chương trình.
        Mời bạn nhập lựa chọn
        `
    ))
    switch(choice) {
            case 1 : {
                books.forEach(book => {
                    console.log (`
                    Thể loại sách:
                    ${book.category}
                    `)
                }) 
                let choosecategoryBook = prompt("Nhập thể loại sách bạn muốn xem Hoặc xem hết (chọn 1)")
                let filterBookcategorys = books.filter(book => {
                    return book.category === choosecategoryBook;
                })
                if (filterBookcategorys.length > 0 ) {
                    filterBookcategorys.forEach(filterBookcategory => {
                        console.log(
                            `
                            ID: ${filterBookcategory.id}
                            Name: ${filterBookcategory.name}
                            Price: ${filterBookcategory.price}
                            Quantity: ${filterBookcategory.quantity}
                            Category: ${filterBookcategory.category}
                            `
                        )
                    })
                }else if (choosecategoryBook === "1") {
                    books.forEach(book => {
                        console.log(
                            `
                            =======> Danh sách sách <======
                            ID:    ${book.id}
                            Name:  ${book.name}
                            Price: ${book.price}
                            Quantity: ${book.quantity}
                            Category: ${book.category}
                            `
                        )
                    })

                }else {
                    alert("Không có thể loại sách này..")
                }
                
                break;
            }
            case 2: {
                let newBookName = prompt("Nhập tên sách bạn muốn thêm");
                let newBookPrice = Number(prompt("Nhập giá tiền cuốn sách"));
                if (isNaN(newBookPrice)) {
                    alert("Giá tiền bạn nhập cần phải là số!!!!");
                    break;
                }
                let newBookQuantity =Number( prompt("Nhập số lượng sách "));
                if (isNaN(newBookQuantity)) {
                    alert("Số lượng sách bạn nhập phải là số!!!");
                }
                let newBookCategory = prompt("Nhập thể loại sách")

                let createBookNew = {
                            id: books.length + 1,
                            name: newBookName,
                            price: newBookPrice,
                            quantity: newBookQuantity,
                            category: newBookCategory,
                        }
                        books.push(createBookNew);
                        alert("Bạn đã thêm sách mới thành công!!!!");
                        break;

            }
            case 3: {
                let choice = Number(prompt(
                    `
                    1. Tìm kiếm sách theo ID.
                    2. Tìm kiếm sách theo tên.
                    `))
                    switch(choice) {
                        case 1: {
                            let findBookbyID = Number(prompt("Nhập ID sách bạn muốn tìm"));
                            let findbookbyIDs = books.findIndex(findbookbyID => {
                                return findbookbyID.id === findBookbyID;
                            })
                            if (findbookbyIDs === -1) {
                                console.log("ID sách bạn tìm không có trong danh sách!!")
                            }else {
                                console.log ( 
                                    `
                                    =====> Sách mà bạn tìm <====
                                    ID:    ${books[findbookbyIDs].id}
                                    Name:  ${books[findbookbyIDs].name}
                                    Price: ${books[findbookbyIDs].price}
                                    Quantity: ${books[findbookbyIDs].quantity}
                                    Category: ${books[findbookbyIDs].category}
                                    `
                                )
                            }
                            break;
                        }
                        case 2: {
                            let findBookbyName = prompt("Nhập vào tên sách mà bạn muốn tìm");
                            let findbyNames = books.findIndex(findbyName => {
                                return findbyName.name === findBookbyName
                            })
                            if (findbyNames === -1) {
                                console.log("Tên sách bạn tìm không có trong danh sách!!")
                            }else {
                                console.log ( 
                                    `
                                    =====> Sách mà bạn tìm <====
                                    ID:    ${books[findbyNames].id}
                                    Name:  ${books[findbyNames].name}
                                    Price: ${books[findbyNames].price}
                                    Quantity: ${books[findbyNames].quantity}
                                    Category: ${books[findbyNames].category}
                                    `
                                )
                            }
                            break;

                        }
                    }

            }
            case 4 : {
                let paidbyId = Number(prompt("Nhập id sách cần mua"));
                let findpaidbyIDs = books.findIndex(findpaidbyID => {
                    return findpaidbyID.id === paidbyId
                })
                if (findpaidbyIDs === -1) {
                    alert("Không có ID sách này trong kho sách")
                }else {
                    let paidbyIdQuantity = Number(prompt("Nhập số lượng sách cần mua"));
                    books[findpaidbyIDs].quantity -= paidbyIdQuantity;
                    alert(`Bạn đã mua sách [${books[findpaidbyIDs].name}] thành công!!`);
                    let totalPriceBook = paidbyIdQuantity * books[findpaidbyIDs].price;
                    let listpaidBooks = {
                        totalPrice:totalPriceBook,
                        totalQuantity:paidbyIdQuantity,

                    }
                    carts.push(listpaidBooks)
                }
                break;
            }
            case 5: {
                 
                 let choice = Number(prompt(
                `
                1. Sắp xếp sản phẩm theo giá tăng dần.
                2. Sắp xếp sản phẩm theo giá giảm dần.
                3. Thoát.
                `
                ))
                switch(choice) {
                    case 1: {
                        let sortBooks = books.sort((a,b) => a.price - b.price)
                        sortBooks.forEach(sortBook => {
                        console.log(
                            `
                            ===> Sản phẩm được sắp xếp tăng dần <====
                            ID: ${sortBook.id}
                            Name: ${sortBook.name}
                            Quantity: ${sortBook.quantity}
                            Price: ${sortBook.price}
                            Category: ${sortBook.category}
                            `)
                    })
                            break;
                    }
                    case 2: {
                        let sortBooksLowests = books.sort((a,b) => b.price - a.price)
                        sortBooksLowests.forEach(sortBooksLowest => {
                        console.log(
                            `
                            ===> Sản phẩm được sắp xếp giảm dần <====
                            ID: ${sortBooksLowest.id}
                            Name: ${sortBooksLowest.name}
                            Quantity: ${sortBooksLowest.quantity}
                            Price: ${sortBooksLowest.price}
                            Category: ${sortBooksLowest.category}
                            `)
                    })
                            break;
                    }
            
            }
            break;
        }
        case 6: {
            let totalBookPrice = carts.reduce((accurmulate,currentvalue) => {
                return accurmulate.totalPrice + currentvalue.totalPrice
            });
            let totalBookQuantity = carts.reduce((accurmulate,currentvalue) => {
                return accurmulate.totalQuantity + currentvalue.totalQuantity
            });

            console.log(`
                Tổng số tiền trong giỏ hàng ${totalBookPrice} VND
                Tổng số lượng sách đã mua ${totalBookQuantity} Sách
                `);
            break;

        }
        case 7: {
            let totalBookinstore = books.reduce((accurmulate,currentvalue) => {
                return accurmulate.quantity + currentvalue.quantity
            })
            console.log(`Tổng số sách còn trong kho ${totalBookinstore} Sách`)
            break;
        }
        case 8: {
            alert("Thoát chương trình.....!!!");
            break;
        }
        default: {
            alert("Không có chức năng này trong chương trình...");
            break;
        }
    }

}while (choice !== 8)