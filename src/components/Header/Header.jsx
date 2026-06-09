

function Header() {
  return (
    <header className="flex flex-col justify-center font-serif pt-30 items-center">
        <div className="text-center text-4xl leading-12">
            <h1>We are <i>farmers,purveyors,</i> and eaters of<br/> organically grown food.</h1>
        </div>
        <div className="mt-10 bg-[#426B1F] py-2 px-4 rounded-sm text-white cursor-pointer">
            <button className="cursor-pointer">Browse our shop</button>
        </div>
    </header>
  )
}

export default Header