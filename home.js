const validPin = 753192

document.getElementById("addMoney-btn").addEventListener("click",function(e){
    e.preventDefault()

   const bank = document.getElementById("bank").value 
   const accountNumber = document.getElementById("account-number").value 
   const Amount = parseInt(document.getElementById("add-amount").value )
   const Pin = parseInt(document.getElementById("add-pin").value) 
   const avilableBalance = parseInt(document.getElementById("avilable-balance").innerText)

   if(accountNumber.length <11){
    alert("please provide valid account number")
    return;
   }

   if( Pin !==validPin){
    alert("please provide valid pin number")
    return;
   }
   const totalNewAvilableBalance = Amount + avilableBalance

   document.getElementById("avilable-balance").
   innerText = totalNewAvilableBalance
})

// toggline feature 
document.getElementById("add-btn").addEventListener("click",function(){
    document.getElementById("cash-out-parent").style.display = "none"
    document.getElementById("add-money-parent").style.display = "block"

})
document.getElementById("cash-out-btn").addEventListener("click",function(){
    document.getElementById("add-money-parent").style.display = "none"
    document.getElementById("cash-out-parent").style.display = "block"

})