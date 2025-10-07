document.getElementById("stampForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const stamp1 = parseInt(document.getElementById("stamp1").value);
    const stamp3 = parseInt(document.getElementById("stamp3").value);
    const mStamp = parseInt(document.getElementById("mStamp").value);
    const sales = parseFloat(document.getElementById("sales").value);

    if (isNaN(stamp1) || isNaN(stamp3) || isNaN(mStamp) || isNaN(sales)) {
        alert("กรุณากรอกตัวเลขให้ครบทุกช่อง");
        return;
    }

    if (sales <= 0) {
        alert("ยอดขายต้องมากกว่า 0 บาท!");
        return;
    }

    const totalStampValue = (stamp1 * 1) + (stamp3 * 3) + (mStamp * 1);
    const percentage = (totalStampValue / sales) * 100;

    const resultDiv = document.getElementById("result");
    resultDiv.innerHTML = `
        <h2>✨ ผลการคำนวณ ✨</h2>
        <div class="result-grid">
            <div class="result-card stamp-card">
                <div class="card-icon">🎫</div>
                <div class="card-title">จำนวนแสตมป์ 1 บาท</div>
                <div class="card-value">${stamp1} <span class="unit">ดวง</span></div>
            </div>
            <div class="result-card stamp-card">
                <div class="card-icon">🎟️</div>
                <div class="card-title">จำนวนแสตมป์ 3 บาท</div>
                <div class="card-value">${stamp3} <span class="unit">ดวง</span></div>
            </div>
            <div class="result-card stamp-card">
                <div class="card-icon">📱</div>
                <div class="card-title">จำนวน M-Stamp</div>
                <div class="card-value">${mStamp} <span class="unit">ดวง</span></div>
            </div>
        </div>
        <div class="summary-section">
            <div class="summary-item total-value">
                <span class="summary-label">💰 มูลค่ารวมของแสตมป์ทั้งหมด</span>
                <span class="summary-value">${totalStampValue.toFixed(2)} บาท</span>
            </div>
            <div class="summary-item sales-total">
                <span class="summary-label">💵 ยอดขายทั้งหมด</span>
                <span class="summary-value">${sales.toFixed(2)} บาท</span>
            </div>
            <div class="summary-item percentage-highlight">
                <span class="summary-label">📊 คิดเป็นเปอร์เซ็นต์</span>
                <span class="summary-value-big">${percentage.toFixed(2)}%</span>
            </div>
        </div>
    `;
    resultDiv.style.display = 'block';
});