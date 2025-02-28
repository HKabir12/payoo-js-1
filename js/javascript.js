
// const k=document.getElementById("kabir").innerHTML='zkkabir';
// console.log(k);
document
  .getElementById("login-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();

    const accountNumber = document.getElementById("account-number").value;
    const pin = document.getElementById("pin-number").value;
    const pinconvert = Number(pin); 

    if (accountNumber.length === 11) {
      if ( pinconvert === 1234) { 
        window.location.href="./main.html";
      } else {
        alert("NO");
      }
    } else {
      alert("Enter valid number");
    }
  });
