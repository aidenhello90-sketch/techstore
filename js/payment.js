$(document).ready(function() {
    // retrieve value from sessionStorage
    var paymentAmt = sessionStorage.getItem("totalCost");

    // set value in html element
    $("#amt-value").html(paymentAmt);

    paypal.Buttons().render('#paypal-btn');

    
function createOrder(data,actions){
    paypal.Buttons(
        {
            createOrder:(createOrderFunction),
            onApprove: function(data,actions){
                return actions.order.capture().then(function(details){
                    alert('Transaction completed by '
                        + details.payer.name.given_name);
                });
            }
        }
    ).render('#paypal-btn');
    }
});


   



