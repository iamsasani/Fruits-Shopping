

function Product() {
  return (
            <article className="flex border border-gray-300 w-202.25 h-40 bg-[#FAFAF5] rounded-3xl overflow-hidden relative ">
          <div>
            <img src="/image/tomato.jpg" className="w-40 " />
          </div>
          <div className="flex flex-col w-50 m-3">
            <h3 className="text-2xl text-gray-800 font-serif">
              Heirloom tomato
            </h3>
            <p className="text-lg font-sans text-gray-500"> $5.99 / lb</p>

            <span className="border border-gray-200 px-3 py-2 w-2/3 bg-white rounded-3xl flex justify-between items-center mt-5">
              <p>1 lb </p>
              <span className="w-4 ">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path d="M352.9 21.2L308 66.1 445.9 204 490.8 159.1C504.4 145.6 512 127.2 512 108s-7.6-37.6-21.2-51.1L455.1 21.2C441.6 7.6 423.2 0 404 0s-37.6 7.6-51.1 21.2zM274.1 100L58.9 315.1c-10.7 10.7-18.5 24.1-22.6 38.7L.9 481.6c-2.3 8.3 0 17.3 6.2 23.4s15.1 8.5 23.4 6.2l127.8-35.5c14.6-4.1 27.9-11.8 38.7-22.6L412 237.9 274.1 100z" />
              </svg>
              </span>
            </span>
          </div>

            <div className="absolute right-6 top-3 text-lg"><span>$5.99</span></div>
        </article>
  )
}

export default Product