function loginUser(e) {
  e.preventDefault();
  document.getElementById('msg').textContent = 'Welcome, ' + document.getElementById('user').value + '!';
}
