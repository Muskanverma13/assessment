import { useNavigate } from 'react-router-dom';
function WelcomePage() {

    const navigate = useNavigate(); 

  return (
// welcome  to popx heading 
    <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4 py-8 sm:py-12">
      <div className="bg-gray-100 p-6 sm:p-10 rounded-lg shadow-lg w-full max-w-md flex flex-col h-full min-h-[500px] sm:min-h-[650px]">

        <div className="flex flex-col flex-1 justify-end">
          <h2 className="text-2xl sm:text-4xl text-start font-medium">Welcome to PopX</h2>
          <p className="text-start pt-4 text-gray-500 text-sm sm:text-base">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit
          </p>
        </div>

{/* buttons */}
        <div className="mt-10 space-y-4">
          <button
           onClick={() => navigate('/create')}
            className="w-full bg-purple-600 text-white py-3 rounded-md font-medium text-base sm:text-lg"
          >
            Create Account
          </button>
          <button
          onClick={() => navigate('/signin')}
            className="w-full bg-gray-200 text-gray-700 py-3 rounded-md font-medium text-base sm:text-lg"
          >
            Already Registered? Login
          </button>
        </div>


      </div>
    </div>
  );
}

export default WelcomePage;
