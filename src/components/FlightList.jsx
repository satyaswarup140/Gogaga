import FlightCard from "./FlightCard";

export default function FlightList() {
  return (
    <div className="flight-grid">
      <div>
        <h4>Departure Flights</h4>
        <FlightCard airline="Air India" time="11:30 → 18:55" price="₹105,300" />
        <FlightCard airline="Indigo" time="20:50 → 06:20" price="₹13,300" />
      </div>

      <div>
        <h4>Return Flights</h4>
        <FlightCard airline="Air India" time="13:15 → 06:15" price="₹105,300" />
        <FlightCard airline="Star Air" time="09:50 → 17:55" price="₹13,300" />
      </div>
    </div>
  );
}
