document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('registerForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');

    registerForm.addEventListener('submit', function(event) {
        event.preventDefault(); 
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        
        fetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('ลงทะเบียนสำเร็จ! กรุณาเข้าสู่ระบบ');
                window.location.href = 'login-and-register.html';
            } else {
                errorMessage.textContent = data.message;
                errorMessage.style.display = 'block';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            errorMessage.textContent = 'เกิดข้อผิดพลาดในการเชื่อมต่อ';
            errorMessage.style.display = 'block';
        });
    });
});