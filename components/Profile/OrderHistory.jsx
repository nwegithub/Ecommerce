export default function OrderHistory() {
  const orders = [
    {
      id: "ORD123",
      date: "2026-05-01",
      total: "$120",
      status: "Delivered",
    },
    {
      id: "ORD124",
      date: "2026-05-03",
      total: "$80",
      status: "Pending",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-4">Order History</h2>

      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border p-4 rounded-lg flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{order.id}</p>
              <p className="text-sm text-gray-500">{order.date}</p>
            </div>

            <div>
              <p>{order.total}</p>
              <p className="text-sm text-gray-500">{order.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}