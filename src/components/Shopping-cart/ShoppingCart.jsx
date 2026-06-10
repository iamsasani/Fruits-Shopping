import Navigation from "../Main/Navigation/Navigation";
import Product from "./product";
import "./ShoppingCart.css";
function ShoppingCart() {
  return (
    <div>
      <Navigation />
      <div className=" flex flex-col justify-between px-10 py-8">
        <h1 className="text-4xl font-serif ">
          Basket <sub className="font-sans text-sm text-gray-500">3 items</sub>
        </h1>
        <br />
        <hr className="text-gray-300" />
      </div>
      ;{" "}
      <div className="flex">
        <div className="  flex flex-col justify-between px-10 py-8 gap-10 ">
          <Product />
          <Product />
          <Product />
          <Product />
          <Product />
        </div>
        {/* product contentt */}
        <div className="w-100 p-10 h-85 rounded-4xl  border border-gray-300 bg-[#FAFAF5] mt-7">
          <h2 className="text-xl font-medium mb-5">Order suummary</h2>
          <div className="content">
            <p>subtotal</p>
            <span>$27.44</span>
          </div>
          <div className="content">
            <p>shipping</p>
            <span>$3.99</span>
          </div>
          <div className="content">
            <p>tax</p>
            <span>$2.00</span>
          </div>
          <div className="content">
            <p>total</p>
            <span>$33.43</span>
          </div>
          <div className="flex justify-between items-center bg-[#426B1F] px-4 py-2 text-white rounded-lg">
            <button>continue to payment</button>{" "}
            <span className="w-4 ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
