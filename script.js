// Rating
document.addEventListener('DOMContentLoaded', () => {
    const ratingContainer = document.querySelector('.rating');
    const stars = ratingContainer.querySelectorAll('span');

    // 1. Logic HOVER (Tùy chọn: nếu bạn muốn JavaScript kiểm soát thay vì CSS)
    // Thực tế, CSS ở trên đã làm rất tốt, nên phần này có thể bỏ qua.

    // 2. Logic CLICK (Lưu trạng thái)
    stars.forEach(star => {
        star.addEventListener('click', () => {
            // Lấy giá trị ngôi sao được click (1 đến 5)
            const value = star.dataset.value; 
            
            // Xóa class 'active' khỏi tất cả các sao
            stars.forEach(s => s.classList.remove('active'));
            
            // Thêm class 'active' vào sao được click
            star.classList.add('active');

            // Thêm class 'rated' vào container để kích hoạt CSS lưu màu
            ratingContainer.classList.add('rated');
            
            // Gửi dữ liệu đi (hoặc làm gì đó với điểm đánh giá)
            console.log('Bạn đã chọn: ' + value + ' sao.');
            
            // Bạn có thể gửi giá trị này (biến 'value') lên server/database ở đây.
        });
    });
});

//music box
document.addEventListener('DOMContentLoaded', function() {
    // Lấy phần tử nút bấm (cat-toggle-area)
    const toggleButton = document.getElementById('music-button');
    // Lấy phần tử playlist
    const playlist = document.getElementById('musicplaylist');
    // Lấy phần tử cha bao bọc (.musicbox)
    const musicBox = document.querySelector('.musicbox'); 
    
    // Chiều cao playlist và chiều cao cố định của mèo/chữ (Cần điều chỉnh)
    const PLAYLIST_HEIGHT = 350; // Ước tính chiều cao thực tế của iframe
    const BASE_HEIGHT = 300; // Chiều cao ban đầu của musicbox (chỉ chứa chữ và mèo)

    if (toggleButton && playlist && musicBox) {
        toggleButton.addEventListener('click', function() {
            playlist.classList.toggle('active'); 
            
            if (playlist.classList.contains('active')) {
                // Tăng chiều cao của musicbox
                // Chiều cao mới = Chiều cao ban đầu + Chiều cao playlist
                musicBox.style.height = (BASE_HEIGHT + PLAYLIST_HEIGHT) + 'px'; 
            } else {
                // Trả về chiều cao ban đầu
                musicBox.style.height = BASE_HEIGHT + 'px';
            }
        });
    }
});