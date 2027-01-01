
const Header = () => {
  const navItems = [
    "Products",
    "Calibration Services",
    "Food Grade Lubricants",
    "Automation Innovation",
    "Contact Us",
    "About Us",
  ];

  return (
    <header className="bg-black text-white">
      <div className="flex items-center justify-between px-8 py-4">

        <div className="flex items-center gap-4">
          <img
            src="/q tech logo.jpeg"
            alt="Q-Tech Industrial Control Logo"
            className="w-24 h-22 rounded-full object-cover"
          />

          <h1 className="text-3xl font-bold whitespace-nowrap">
            Q-Tech Industrial Control
          </h1>
        </div>

        <nav>
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  className="text-md font-bold text-gray-300 transition-colors duration-200 hover:text-yellow-500"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
};

export default Header;
