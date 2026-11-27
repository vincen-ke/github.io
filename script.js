const SECRET_PWD = "1234"; // 👈 在這裡修改你要設定的密碼

const lockScreen = document.getElementById('lockScreen');
const mainContent = document.getElementById('mainContent');
const pwdInput = document.getElementById('pwdInput');
const unlockBtn = document.getElementById('unlockBtn');
const errorMsg = document.getElementById('errorMsg');

// 檢查這次開啟分頁是否已經解鎖過
if (sessionStorage.getItem('unlocked') === 'true') {
  showWebsite();
}

function showWebsite() {
  lockScreen.style.display = 'none';
  mainContent.style.display = 'block';
}

function checkPassword() {
  if (pwdInput.value === SECRET_PWD) {
    sessionStorage.setItem('unlocked', 'true');
    showWebsite();
  } else {
    errorMsg.style.display = 'block';
    pwdInput.value = '';
  }
}

unlockBtn.addEventListener('click', checkPassword);
pwdInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') checkPassword();
});

// 深色模式切換功能
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? '切換淺色模式' : '切換深色模式';
});
