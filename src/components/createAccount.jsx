import { useNavigate } from 'react-router-dom';
function CreateAccount() {
    const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col justify-end items-center px-4 pt-10 pb-10 sm:pt-16">

      {/* Card container */}
      <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-lg w-full max-w-sm">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-semibold mb-4 sm:mb-6 text-start">
          Create your<br />PopX account
        </h2>

        {/* Form fields */}
        <div className="space-y-5 sm:space-y-6">
          <div className="relative">
            <label className="text-gray-500 text-xs sm:text-sm absolute top-[-10px] left-3 bg-gray-100 px-1 text-purple-600">
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="border border-gray-300 p-2 sm:p-3 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-purple-600 bg-gray-100"
              required
            />
          </div>

          <div className="relative">
            <label className="text-gray-500 text-xs sm:text-sm absolute top-[-10px] left-3 bg-gray-100 px-1 text-purple-600">
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="border border-gray-300 p-2 sm:p-3 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-purple-600 bg-gray-100"
              required
            />
          </div>

          <div className="relative">
            <label className="text-gray-500 text-xs sm:text-sm absolute top-[-10px] left-3 bg-gray-100 px-1 text-purple-600">
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              className="border border-gray-300 p-2 sm:p-3 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-purple-600 bg-gray-100"
              required
            />
          </div>

          <div className="relative">
            <label className="text-gray-500 text-xs sm:text-sm absolute top-[-10px] left-3 bg-gray-100 px-1 text-purple-600">
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              className="border border-gray-300 p-2 sm:p-3 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-purple-600 bg-gray-100"
              required
            />
          </div>

          <div className="relative">
            <label className="text-gray-500 text-xs sm:text-sm absolute top-[-10px] left-3 bg-gray-100 px-1 text-purple-600">
              Company name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="border border-gray-300 p-2 sm:p-3 rounded-md w-full focus:outline-none focus:ring-1 focus:ring-purple-600 bg-gray-100"
              required
            />
          </div>
        </div>

        {/* Radio buttons */}
        <div className="mt-5 sm:mt-6">
          <p className="text-gray-700 mb-2 text-start text-sm sm:text-base">Are you an Agency?</p>
          <div className="flex space-x-4">
            <label className="inline-flex items-center space-x-1 text-sm">
              <input
                type="radio"
                name="agencyRadio"
                value="yes"
                className="form-radio"
                defaultChecked
              />
              <span>Yes</span>
            </label>
            <label className="inline-flex items-center space-x-1 text-sm">
              <input type="radio" name="agencyRadio" value="no" className="form-radio" />
              <span>No</span>
            </label>
          </div>
        </div>

        {/* Button */}
        <button
         onClick={() => navigate('/profile')}
          className="w-full bg-purple-600 text-white py-2 sm:py-3 rounded-md font-medium text-base sm:text-lg mt-5"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default CreateAccount;
