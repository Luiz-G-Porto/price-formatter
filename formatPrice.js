function formatPrice(cents) {
    const sign = cents < 0 ? "-" : "";
    const abs = Math.abs(cents);

    const euros = Math.floor(abs / 100);
    const remainder = String(abs % 100).padStart(2, "0");

    return sign + "€" + euros + "." + remainder;
}

module.exports = { formatPrice };

