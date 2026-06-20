// Biến toàn cục dùng để lưu trữ danh sách dữ liệu trong RAM máy người dùng
let khoDuLieu = [];

// Hàm 1: Chuyển giao diện từ Welcome sang Dashboard chính
function vaoDashboard() {
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('main-dashboard').style.display = 'flex';
    hienThiDuLieu(khoDuLieu); // Vẽ dữ liệu ra màn hình
}

// Hàm 2: Nhập dữ liệu từ file JSON có sẵn
function nhapFileJson() {
    let input = document.getElementById('file-input');
    if (input.files.length === 0) return;
    
    let file = input.files[0];
    let reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            khoDuLieu = JSON.parse(e.target.result);
            if (!Array.isArray(khoDuLieu)) {
                khoDuLieu = [khoDuLieu]; // Ép về dạng mảng nếu người dùng nhập 1 object đơn lẻ
            }
            alert("Đã nhập dữ liệu từ file thành công!");
            vaoDashboard();
        } catch (error) {
            alert("File không đúng định dạng cấu trúc JSON chuẩn!");
        }
    };
    reader.readAsText(file);
}

// Hàm 3: Bấm tạo mới nếu không có file save cũ
function taoKhoMoi() {
    khoDuLieu = []; // Khởi tạo mảng rỗng
    vaoDashboard();
}

// Hàm 4: Hiển thị (Vẽ) dữ liệu JSON ra bảng thống kê bên phải
function hienThiDuLieu(danhSach) {
    let vungHienThi = document.getElementById('data-list');
    vungHienThi.innerHTML = ""; // Xóa dữ liệu cũ đi để vẽ lại
    
    if (danhSach.length === 0) {
        vungHienThi.innerHTML = "<p style='text-align:center; color:#999;'>Kho dữ liệu đang trống. Hãy thêm dữ liệu ở cột bên trái!</p>";
        return;
    }
    
    danhSach.forEach(item => {
        let linkHtml = item.duong_link ? `<a href="${item.duong_link}" target="_blank">🔗 Liên kết: ${item.duong_link}</a>` : "";
        
        let htmlThe = `
            <div class="data-item">
                <h3>${item.ten_chu}</h3>
                ${linkHtml}
                <p><strong>Chú thích:</strong> ${item.chu_thich}</p>
            </div>
        `;
        vungHienThi.innerHTML += htmlThe;
    });
}

// Hàm 5: Thêm dữ liệu mới từ Form nhập liệu bên trái vào file JSON
function themDuLieuMoi() {
    let ten = document.getElementById('input-ten').value.trim();
    let link = document.getElementById('input-link').value.trim();
    let chuThich = document.getElementById('input-chuthich').value.trim();
    
    if (!ten || !chuThich) {
        alert("Vui lòng điền ít nhất là Tên chữ và Chú thích nhé!");
        return;
    }
    
    // Tạo cấu trúc object theo đúng dàn bài JSON đã thiết lập
    let doiTuongMoi = {
        id: Date.now(), // Dùng thời gian hiện tại làm ID duy nhất không trùng lặp
        ten_chu: ten,
        duong_link: link ? link : null,
        chu_thich: chuThich
    };
    
    // Đẩy vào mảng tổng
    khoDuLieu.push(doiTuongMoi);
    
    // Xóa sạch chữ trong ô nhập để chuẩn bị nhập từ tiếp theo
    document.getElementById('input-ten').value = "";
    document.getElementById('input-link').value = "";
    document.getElementById('input-chuthich').value = "";
    
    // Vẽ lại bảng thống kê để cập nhật từ mới vừa thêm
    hienThiDuLieu(khoDuLieu);
}

// Hàm 6: Tìm kiếm kí tự, từ, chú thích siêu tốc tại Local
function timKiemLocal() {
    let tuKhoa = document.getElementById('search-bar').value.toLowerCase();
    
    // Lọc dữ liệu dựa trên tên chữ hoặc nội dung chú thích có chứa từ khóa không
    let ketQuaLoc = khoDuLieu.filter(item => {
        return item.ten_chu.toLowerCase().includes(tuKhoa) || 
               item.chu_thich.toLowerCase().includes(tuKhoa);
    });
    
    // Vẽ lại bảng chỉ hiển thị những từ khớp với kết quả tìm kiếm
    hienThiDuLieu(ketQuaLoc);
}

// Hàm 7: Xuất dữ liệu trong RAM thành file JSON để tải về máy (Save Game)
function xuatFileJson() {
    if (khoDuLieu.length === 0) {
        alert("Kho dữ liệu đang trống, không có gì để xuất file cả!");
        return;
    }
    
    // Biến mảng dữ liệu thành chuỗi chữ JSON thụt lề 2 khoảng trắng cho đẹp
    let chuoiJson = JSON.stringify(khoDuLieu, null, 2);
    let blob = new Blob([chuoiJson], { type: "application/json" });
    
    // Mẹo tạo link ảo để trình duyệt tự động kích hoạt tải xuống
    let link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = "data_knowledge.json"; // Tên file khi tải về máy
    link.click();
}