document
  .getElementById("cashout-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const amount = document.getElementById("cashout-amount").value;
    const convertAmount = parseFloat(amount);
    const pin = document.getElementById("chashout-pin").value;
    console.log(typeof pin);
    const convertPin = parseInt(pin);
    const mainBalance = document.getElementById("mainbalance").innerText;
    const convrtMainBalance = parseFloat(mainBalance);
    const accountNumber2 = document.getElementById("Acount-nunber2").value;
    if (accountNumber2.length === 11) {
      if (convertPin === 1234) {
        if (convrtMainBalance >= convertAmount) {
          const sub = convrtMainBalance - convertAmount;
          document.getElementById("mainbalance").innerText = sub;
        } else {
          alert("Below Balance");
        }
      } else {
        alert("Please give pin and Amount");
      }
    } else {
      alert("number not correct");
    }
  });
