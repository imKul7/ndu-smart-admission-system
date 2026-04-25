export function getLoggedInUser() {
  const user = localStorage.getItem('ndu_user');

  if (!user) {
    return null;
  }

  return JSON.parse(user);
}

export function requireLogin() {
  const user = getLoggedInUser();

  if (!user) {
    alert('Silakan login terlebih dahulu.');
    window.location.href = './login.html';
    return null;
  }

  return user;
}

export function logoutUser() {
  localStorage.removeItem('ndu_user');
  window.location.href = './login.html';
}