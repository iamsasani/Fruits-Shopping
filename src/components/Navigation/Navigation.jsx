import "./Navigation.css";
function Navigation() {
  return (
    <nav className="nav">
      <div>
        <h1 className="title">World peas</h1>
      </div>

      <div>
        <ul className="list">
          <li><button>Shop</button></li>
          <li><button>Newstand</button></li>
          <li><button>Who we are</button></li>
          <li><button>My profile</button></li>
          <li className="bg-[#426B1F] px-4 py-2 rounded-sm text-white"><button>Basket (3)</button></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
