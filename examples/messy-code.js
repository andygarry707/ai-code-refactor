function calculateTotal(items) {
var total = 0;
for(var i=0;i<items.length;i++){
if(items[i].price){
total+=items[i].price*items[i].quantity;
}
}
return total;
}

function processOrder(order){
if(!order){
return null;
}
var total=calculateTotal(order.items);
if(total>100){
total=total*0.9;
}
var tax=total*0.1;
return {total:total+tax,discount:total>100};
}