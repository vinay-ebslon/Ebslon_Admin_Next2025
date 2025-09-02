import { MdOutlineRemoveRedEye } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import loginimg from "../../assets/img/logo.png";
import { FaApple, FaGoogle } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // 🔐 Add auth check here

    navigate("/dashboard");
  };
  return (
    <div className="bg-[#fefce9] min-h-screen w-full">
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r  px-4 py-6">
        <div className="w-full max-w-6xl bg-white rounded-3xl shadow-lg overflow-hidden flex">
          {/* Left Side: Form */}
          <div className="w-1/2 px-12 py-16 flex flex-col justify-center">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2 text-center">
              Login
            </h2>
            <p className="text-sm text-gray-500 mb-6 text-center">
              Sign up and get 30 day free trial!
            </p>

            <form className="space-y-9 mt-9">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-blue-500"
              />
              <div className="relative">
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-3 rounded-xl font-semibold transition"
                onClick={handleLogin}
              >
                Submit
              </button>
            </form>
            <div className="flex justify-center gap-4 mt-5 h-24"></div>
          </div>
          <div
            className="w-1/2 bg-cover bg-center relative"
            style={{ backgroundImage: "url('/loginimg.jpg')" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#00000066] to-transparent p-6 flex flex-col justify-between text-white">
              <div>
                <div className="bg-yellow-400 text-black px-4 py-2 rounded-xl inline-block mb-4 text-sm font-medium">
                  Task Review With Team
                  <br />
                  <span className="text-xs font-normal">09:30am - 10:00am</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
