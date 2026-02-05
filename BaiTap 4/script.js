const courseList = [];
const userList = [];

let mainOption = 0;

do {
    mainOption = Number(prompt(`
    ===== QUẢN LÝ HỆ THỐNG =====
    1. Quản lý khóa học
    2. Quản lý người dùng
    3. Thoát
    Nhập lựa chọn:
    `));

    switch (mainOption) {
        case 1: {
            let courseOption = 0;

            do {
                courseOption = Number(prompt(`
                --- QUẢN LÝ KHÓA HỌC ---
                1. Thêm khóa học
                2. Tìm kiếm khóa học theo tên
                3. Xóa khóa học
                4. Thoát
                Nhập lựa chọn:
                `));

                switch (courseOption) {
                    case 1: {
                        let courseName = prompt("Nhập tên khóa học");
                        let instructorName = prompt("Nhập tên giảng viên");

                        let newCourse = {
                            id: courseList.length + 1,
                            name: courseName,
                            instructor: instructorName,
                            students: []
                        };

                        courseList.push(newCourse);
                        alert("Thêm khóa học thành công");
                        break;
                    }

                    case 2: {
                        let searchName = prompt("Nhập tên khóa học cần tìm");
                        let foundCourse = courseList.find(
                            course => course.name === searchName
                        );

                        if (!foundCourse) {
                            alert("Không tìm thấy khóa học");
                        } else {
                            console.log(foundCourse);
                        }
                        break;
                    }

                    case 3: {
                        let deleteCourseId = Number(prompt("Nhập id khóa học cần xóa"));
                        let courseIndex = courseList.findIndex(
                            course => course.id === deleteCourseId
                        );

                        if (courseIndex === -1) {
                            alert("Không tồn tại khóa học");
                            break;
                        }

                        userList.forEach(user => {
                            user.registeredCourses = user.registeredCourses.filter(
                                courseId => courseId !== deleteCourseId
                            );
                        });

                        courseList.splice(courseIndex, 1);
                        alert("Xóa khóa học thành công");
                        break;
                    }

                    case 4:
                        break;

                    default:
                        alert("Lựa chọn không hợp lệ");
                }
            } while (courseOption !== 4);

            break;
        }

        case 2: {
            let userOption = 0;

            do {
                userOption = Number(prompt(`
                --- QUẢN LÝ NGƯỜI DÙNG ---
                1. Thêm người dùng mới
                2. Đăng ký khóa học
                3. Hủy đăng ký khóa học
                4. Hiển thị danh sách khóa học của người dùng
                5. Thoát
                Nhập lựa chọn:
                `));

                switch (userOption) {
                    case 1: {
                        let userName = prompt("Nhập tên người dùng");

                        let newUser = {
                            id: userList.length + 1,
                            name: userName,
                            registeredCourses: []
                        };

                        userList.push(newUser);
                        alert("Thêm người dùng thành công");
                        break;
                    }

                    case 2: {
                        let userId = Number(prompt("Nhập id người dùng"));
                        let courseId = Number(prompt("Nhập id khóa học"));

                        let user = userList.find(u => u.id === userId);
                        let course = courseList.find(c => c.id === courseId);

                        if (!user || !course) {
                            alert("Người dùng hoặc khóa học không tồn tại");
                            break;
                        }

                        if (user.registeredCourses.includes(courseId)) {
                            alert("Người dùng đã đăng ký khóa học này");
                            break;
                        }

                        user.registeredCourses.push(courseId);
                        course.students.push(userId);
                        alert("Đăng ký khóa học thành công");
                        break;
                    }

                    case 3: {
                        let userId = Number(prompt("Nhập id người dùng"));
                        let courseId = Number(prompt("Nhập id khóa học"));

                        let user = userList.find(u => u.id === userId);
                        let course = courseList.find(c => c.id === courseId);

                        if (!user || !course) {
                            alert("Không tìm thấy dữ liệu");
                            break;
                        }

                        user.registeredCourses = user.registeredCourses.filter(
                            id => id !== courseId
                        );

                        course.students = course.students.filter(
                            id => id !== userId
                        );

                        alert("Hủy đăng ký khóa học thành công");
                        break;
                    }

                    case 4: {
                        let userId = Number(prompt("Nhập id người dùng"));
                        let user = userList.find(u => u.id === userId);

                        if (!user) {
                            alert("Không tồn tại người dùng");
                            break;
                        }

                        let userCourses = courseList.filter(course =>
                            user.registeredCourses.includes(course.id)
                        );

                        console.log(userCourses);
                        break;
                    }

                    case 5:
                        break;

                    default:
                        alert("Lựa chọn không hợp lệ");
                }
            } while (userOption !== 5);

            break;
        }

        case 3:
            alert("Thoát chương trình");
            break;

        default:
            alert("Lựa chọn không hợp lệ");
    }
} while (mainOption !== 3);
