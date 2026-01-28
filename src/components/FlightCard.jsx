export default function FlightCard({ airline, time, price }) {
  return (
    <div className="flight-card">
      <h5>{airline}</h5>
      <p>{time}</p>
      <p className="price">{price}</p>
      <small>Hand baggage 7kg • Refundable</small>
    </div>
  );
}
