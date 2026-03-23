import Logo from "../assets/oxygenlogo.png";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 py-4 flex items-center justify-between text-white backdrop-blur-md bg-white/10">
      
      {/* Left (empty for balance) */}
      <div className="w-1/3"></div>

      {/* Center (Logo) */}
      <div className="w-1/3 flex justify-center">
        <img src={Logo} alt="logo" className="h-14 object-contain" />
      </div>

      {/* Right (Weather) */}
      <div className="w-1/3 flex justify-end text-sm md:text-base">
        <span>🌤 28°C Ibadan</span>
      </div>

    </nav>
  );
};

export default Navbar;