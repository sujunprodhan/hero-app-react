import Error from '../assets/error-404.png';
import { Link } from 'react-router';
const ErrorPage = () => {
  return (
    <div className="flex justify-center items-center flex-col py-10 space-y-5">
      <img src={Error} alt="" />
      <h1 className="text-5xl font-bold text-[#814fe8]">⚠️Page Not Found</h1>
      <p>The page you are looking for is not available.</p>
      <Link>
      <div className="flex bg-linear-to-r from-[#814fe8] to-[#9b66ef] px-3 py-2 rounded-md text-[#fff]">
        <Link to={'/'}>
        <button className="ml-2">Go Back!</button>
        </Link>
      </div>
      </Link>
    </div>
  );
};

export default ErrorPage;
