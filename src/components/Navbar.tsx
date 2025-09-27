import { useNavigate } from "react-router-dom";
import { Button } from "@/components/Button";

function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 w-full bg-white shadow-sm border-b border-gray-100 z-50">
      <div className="flex justify-between items-center h-16 px-6">
        <div className="flex items-center">
          {/* Espaço reservado para logo ou outros elementos */}
        </div>

        <div className="flex items-center">
          <Button
            onClick={handleLogout}
            className="bg-[#02274F] hover:bg-[#033a6b] text-white font-medium px-24 py-4 text-md"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
