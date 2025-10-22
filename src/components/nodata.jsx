import { FaInbox } from "react-icons/fa";
import "../styles/NoData.css";

export default function NoDataPage({ message = "No Data Found" }) {
  return (
     <main className="main-content">
    <div className="no-data-page">
      <div className="no-data-card">
        <FaInbox className="no-data-icon" />
        <h1 className="no-data-title">{message}</h1>
        <p className="no-data-subtext">
          There’s nothing to display right now. Please check back later.
        </p>
      </div>
    </div>
    </main>
  );
}
