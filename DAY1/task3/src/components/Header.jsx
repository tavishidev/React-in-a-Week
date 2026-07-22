import logo from "/src/assets/logo.png";
function Header() {
  return (
    <header>
      <img src={logo} alt="logo"></img>
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}
export default Header;
