import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { loadProducts , loadProductsFetch} from "../data/products.js";
import { loadCart } from "../data/cart.js";
//import '../data/cart-class.js';


async function loadPage(params) {

  try {
    // throw 'error1;
    await loadProductsFetch();
    const value = await new Promise((resolve , reject) => {
      // throw 'error2'
      loadCart(() =>{
        // reject('error3')
        resolve('value3');
      });
    });

  } catch(error) {
    console.log('Unexpected Error. Please Try Again Later.');
  }
  
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
}

loadPage();

/*
Promise.all([
  loadProductsFetch(),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  })

]).then((values) =>{
  console.log(values);
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
});
*/