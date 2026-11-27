Your task
Create a function called placeOrder(orderId).

Requirements:
1. The function must return a Promise.
2. Use setTimeout() to simulate a server response after 3 seconds.
3. Create a variable isAccepted = true.
4. If isAccepted is true, resolve the Promise with:
   - Message: "Your order has been accepted"
   - Order ID.
5. If isAccepted is false, reject the Promise with "Restaurant rejected your order".
6. Use .then() to display the successful response.
7. Use .catch() to display the error.
8. Use .finally() to display "Order request completed".
Expected output (successful case)
Your order has been accepted
Order ID: 101
Order request completed


Expected output (rejected case)
Restaurant rejected your order
Order request completed


Hint
 You can use an object inside resolve() to send both the message and order ID.
Bonus challenge
After completing the basic task:
1. Change isAccepted to false and test it.
2. Change the delay from 3 seconds to 5 seconds.
3. Try placing two orders with different IDs.
Your goal: Write the complete code yourself without looking at a solution. Send me your code, and I'll review it like a JavaScript interviewer, pointing out mistakes and improvements rather than simply giving you the answer.