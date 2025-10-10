import AppsNot from '../assets/App-Error.png';
import { Link} from 'react-router';

const AppsNotFound = () => {
  return (
    <div className="flex justify-center items-center flex-col py-10 space-y-5">
      <img src={AppsNot} alt="" />
      <h1 className="text-5xl font-bold text-[#814fe8]">⚠️OPPS!! APP NOT FOUND</h1>
      <p>The App you are requesting is not found on our system. please try another apps</p>
      <div className="flex bg-linear-to-r from-[#814fe8] to-[#9b66ef] px-3 py-2 rounded-md text-[#fff]">
        <Link to={'/'}>
        <button className="ml-2">
          Go Back!
        </button>
        </Link>
      </div>
    </div>
  );
};

export default AppsNotFound;
