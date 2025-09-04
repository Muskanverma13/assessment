function Profile() {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-end items-center px-4 pt-10 pb-10 sm:pt-16">
      
      {/* Card container */}
      <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-lg max-w-sm w-full min-h-[500px] sm:min-h-[650px]">
        
        {/* Account Settings section */}
        <h4 className="text-base sm:text-lg font-semibold text-gray-700 text-left mb-4">Account Settings</h4>
        
        {/* Profile section with flexbox */}
        <div className="flex items-center space-x-3 sm:space-x-4 mb-6">
          
          {/* User profile picture with camera icon */}
          <div className="relative w-12 h-12 sm:w-16 sm:h-16">
            <div className="w-full h-full rounded-full overflow-hidden">
              <img 
                src="/profile.jpeg" 
                alt="Profile Picture" 
                className="w-full h-full object-cover" 
              />
            </div>
            {/* Camera icon - positioned absolutely */}
            <div className="absolute bottom-0 right-0 p-1 bg-white rounded-full shadow-md cursor-pointer">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-3 w-3 sm:h-4 sm:w-4 text-gray-700" 
                viewBox="0 0 20 20" 
                fill="currentColor"
              >
                <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                <path fillRule="evenodd" d="M.458 10C1.72 5.56 5.86 2 10.001 2c4.14 0 8.28 3.56 9.542 8-.275 1.135-.87 2.152-1.68 2.984l-2.023-2.023a4 4 0 10-5.743-5.743l-2.023 2.023A10 10 0 01.458 10zM10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          {/* User details */}
          <div className="flex flex-col text-left">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">Marry Doe</h3>
            <p className="text-xs sm:text-sm text-gray-500">Marry@gmail.com</p>
          </div>
        </div>
        
        {/* Paragraph section */}
        <p className="text-gray-500 text-xs sm:text-sm text-left">
          Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Diam Nonummy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

         {/* Horizontal line for separation */}
        <hr className="my-4 sm:my-6 border-gray-300" />

      </div>
    </div>
  );
}

export default Profile;
