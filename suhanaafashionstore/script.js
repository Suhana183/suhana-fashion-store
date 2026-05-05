function order(product) {
    let phone = "919900905265";  // your number with country code (91)

    let message = "Hi, I want to buy " + product;

    let url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}