import { useEffect, useState } from "react";
import $ from "jquery";

export default function Ajax() {
  const [data, setData] = useState([]);

  // AJAX CALL
  useEffect(() => {
    $.ajax({
      url: "/products.json",   // your JSON file
      method: "GET",
      success: function (res) {
        setData(res);
      },
      error: function () {
        alert("Failed to load JSON");
      }
    });
  }, []);

  return (
    <div>
      <h2>Product List (AJAX + jQuery)</h2>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
