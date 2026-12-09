function printerError(s) {
    const errors = s.match(/[n-z]/g);
    return `${errors ? errors.length : 0}/${s.length}`;
}
