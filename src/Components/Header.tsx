import logo from "../assets/logo.png"

export function Header() {
  return (
    <header className="bg-blue">
      <div className="flex max-w-350 mx-auto justify-between items-center">
        <img src={logo} alt="logo" className="w-50 h-30"/>

        <nav className="flex ">
          <ul className="flex gap-8 text-base justify-center items-center text-white font-semibold uppercase">
            <li className="hover:text-yellow cursor-pointer">Sobre</li>
            <li className="hover:text-green cursor-pointer">Serviços</li>
            <li className="hover:text-yellow cursor-pointer">Localização</li>
            <li className="hover:text-green cursor-pointer">Contato</li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
