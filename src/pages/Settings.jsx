import NoData from "../components/nodata";
import Sidebar from "../components/Sidebar";
import "../styles/theme.css";


export default function Settings() {
  

  return (
    <div className="dashboard-container"> 
   <Sidebar/>
        <NoData/>
    </div>
  );
}