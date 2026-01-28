import Sidebar from "./components/Sidebar";
import HeaderTabs from "./components/HeaderTabs";
import PackageTabs from "./components/PackageTabs";
import SearchFilters from "./components/SearchFilters";
import RouteInfo from "./components/RouteInfo";
import FareSummary from "./components/FareSummary";
import FlightList from "./components/FlightList";

import "./styles/global.css";

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="content-wrapper">
        <div className="content-card">
          <HeaderTabs />
          <PackageTabs />
          <SearchFilters />
          <RouteInfo />
          <FareSummary />
          <FlightList />
        </div>
      </div>
    </div>
  );
}
