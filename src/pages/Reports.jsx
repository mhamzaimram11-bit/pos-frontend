import NoDataPage from "../components/nodata";
import Sidebar from "../components/Sidebar";
import "../styles/theme.css";


export default function Report() {
  
  return (
    <div className="dashboard-container"> 
   <Sidebar/>
        <NoDataPage/>
    </div>
  );
}