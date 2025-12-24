import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  return (
    <header className="border-b py-4 px-4 bg-zinc-200">
      <div className="flex justify-between">
        <h1 className="text-xl text-gray-700 cursor-pointer transition-transform duration-200 hover:scale-105" onClick={()=>navigate('/')}>
          WeatherApp - Know your weather
        </h1>
        <button className="text-sm text-green-600 hover:underline cursor-pointer" onClick={() => navigate('/rangeinput')}>
          [Available Database]
        </button>
      </div>
    </header>
  );
}

export default Header;