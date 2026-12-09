function validatePIN (pin) {
  if (typeof pin !== 'string') return false;
  if (pin.length !== 4 && pin.length !== 6) return false;
  
  for (let char of pin){
    if (char < '0' || char > '9') return false;
  }
  
  return true;
}
