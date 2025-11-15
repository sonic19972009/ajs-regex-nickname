export default class Validator {
  validateUsername(username) {
    if (typeof username !== 'string') return false;

    if (!/^[a-zA-Z0-9_-]+$/.test(username)) return false;

    const firstChar = username[0];
    const lastChar = username[username.length - 1];

    if (/[0-9_-]/.test(firstChar)) return false; // начало: цифра, _ или -
    if (/[_-]/.test(lastChar)) return false;     // конец: _ или -

    if (/\d{4,}/.test(username)) return false;  // более 3 цифр подряд

    return true;
  }
}
