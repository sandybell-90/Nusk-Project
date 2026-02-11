<!DOCTYPE html>
<html lang="ar">
<head>
  <meta charset="UTF-8">
  <title>إدارة الرحلات</title>
  <style>
    body {
      background-color: #000;
      color: #d4af37; /* ذهبي */
      font-family: Arial, sans-serif;
      padding: 20px;
      direction: rtl;
    }

    h1 {
      text-align: center;
    }

    .form-group {
      margin-bottom: 10px;
    }

    input {
      padding: 8px;
      width: 100%;
      background-color: #111;
      border: 1px solid #d4af37;
      color: #d4af37;
      border-radius: 4px;
    }

    button {
      margin-top: 10px;
      padding: 10px;
      width: 100%;
      background-color: #d4af37;
      color: #000;
      border: none;
      font-weight: bold;
      cursor: pointer;
      border-radius: 4px;
    }

    button:hover {
      opacity: 0.9;
    }

    .flight {
      border: 1px solid #d4af37;
      padding: 10px;
      margin-top: 15px;
      border-radius: 6px;
    }
  </style>
</head>
<body>

  <h1>إضافة رحلة</h1>

  <div class="form-group">
    <input type="text" id="flightNumber" placeholder="رقم الرحلة">
  </div>

  <div class="form-group">
    <input type="text" id="companyName" placeholder="اسم الشركة">
  </div>

  <div class="form-group">
    <input type="number" id="passengersCount" placeholder="عدد الركاب">
  </div>

  <button onclick="addFlight()">إضافة الرحلة</button>

  <div id="flightsContainer"></div>

  <script>
    function addFlight() {
      const flightNumber = document.getElementById("flightNumber").value;
      const companyName = document.getElementById("companyName").value;
      const passengersCount = document.getElementById("passengersCount").value;

      if (!flightNumber || !companyName || !passengersCount) {
        alert("الرجاء تعبئة جميع الحقول");
        return;
      }

      const flightDiv = document.createElement("div");
      flightDiv.className = "flight";

      flightDiv.innerHTML = `
        <p><strong>رقم الرحلة:</strong> ${flightNumber}</p>
        <p><strong>اسم الشركة:</strong> ${companyName}</p>
        <p><strong>عدد الركاب:</strong> ${passengersCount}</p>
      `;

      document.getElementById("flightsContainer").appendChild(flightDiv);

      // تفريغ الحقول بعد الإضافة
      document.getElementById("flightNumber").value = "";
      document.getElementById("companyName").value = "";
      document.getElementById("passengersCount").value = "";
    }
  </script>

</body>
</html>
