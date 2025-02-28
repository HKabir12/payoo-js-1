document
  .getElementById("add-money")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const amount = document.getElementById("amount").value;
    const convertAmount = parseFloat(amount);
    const pin = document.getElementById("pin").value;
    const convrtPin = parseInt(pin);
    const mainBalance = document.getElementById("mainbalance").innerText;
    const convrtMainBalance = parseFloat(mainBalance);
    const accountNumber = document.getElementById("Acount-nunber").value;
    
    if(accountNumber.length===11){
        if(convrtPin===1234){
            const sum = convertAmount + convrtMainBalance;
            document.getElementById("mainbalance").innerText = sum;
        }
        else{
            alert("Please give pin your pin ")
        }
    }
    else{
        alert("Number is not correct")
    }


    // if (amount && pin) {
    //   if (convrtPin === 1234) {
        // const sum = convertAmount + convrtMainBalance;
    //    document.getElementById("mainbalance").innerText = sum;
    //   }
    //   else{
    //     alert("Please give pin and Amount")
    //   }
    // } else {
    //   alert("pin is not correct")
    // }
  });
