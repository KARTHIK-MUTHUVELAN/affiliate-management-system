import { useEffect, useState } from "react";
import AffiliateLayout from "../../layouts/AffiliateLayout";
import api from "../../services/api";

function MyCreatives() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/creatives").then(({ data }) => setItems(data));
  }, []);

  return (
    <AffiliateLayout>
      <h2 className="section-title">Creatives Library</h2>
      <div className="grid grid-3">
        {items.map((item) => (
          <div key={item._id} className="card">
            <h3>{item.title}</h3>
            <p className="muted">{item.description}</p>
            <p><strong>Type:</strong> {item.type}</p>
            {item.couponCode ? <p><strong>Coupon:</strong> {item.couponCode}</p> : null}
            {item.imageUrl ? <a className="btn btn-secondary" href={item.imageUrl} target="_blank">Open Asset</a> : null}
            {item.fileUrl ? <a className="btn btn-secondary" href={item.fileUrl} target="_blank">Open File</a> : null}
          </div>
        ))}
      </div>
    </AffiliateLayout>
  );
}

export default MyCreatives;
