import { useNavigate } from 'react-router-dom';
function SignIn() {
      const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col justify-end items-center px-4 pt-10 pb-10 sm:pt-16">
      
      {/* Card container */}
      <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-lg max-w-sm w-full min-h-[500px] sm:min-h-[650px]">

        {/* Heading and subtext */}
        <h2 className="text-2xl sm:text-3xl font-semibold mb-2 text-start">
          Signin to your<br />PopX account
        </h2>
        <p className="text-start text-gray-500 mb-6 text-sm sm:text-base">
          Lorem ipsum dolor sit amet,<br /> consectetur adipiscing elit
        </p>

        {/* Input fields */}
        <div className="space-y-5 sm:space-y-6">
          <div className="relative">
            <label className="text-purple-500 text-xs sm:text-sm absolute top-[-10px] left-3 bg-gray-100 px-1">
              Email Address
            </label>
            <input
              type="email"
              className="border border-gray-300 p-2 sm:p-3 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-purple-600 bg-gray-100"
              placeholder="Enter email address"
            />
          </div>

          <div className="relative">
            <label className="text-purple-500 text-xs sm:text-sm absolute top-[-10px] left-3 bg-gray-100 px-1">
              Password
            </label>
            <input
              type="password"
              className="border border-gray-300 p-2 sm:p-3 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-purple-600 bg-gray-100"
              placeholder="Enter password"
            />
          </div>
        </div>

        {/* Login Button */}
        <button
        onClick={() => navigate('/profile')}
           className="w-full bg-purple-600 text-white py-2 sm:py-3 rounded-md font-medium text-base sm:text-lg mt-6"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default SignIn;
