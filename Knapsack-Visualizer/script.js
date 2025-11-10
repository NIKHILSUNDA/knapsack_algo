function generateInputs() {
  const num = document.getElementById("numItems").value;
  const container = document.getElementById("itemsInput");
  container.innerHTML = "";

  for (let i = 0; i < num; i++) {
    container.innerHTML += `
      <div class="item-box">
        <h4>Item ${i + 1}</h4>
        <label>Value:</label>
        <input type="number" id="value${i}" />
        <label>Weight:</label>
        <input type="number" id="weight${i}" />
      </div>`;
  }
}

function solveKnapsack() {
  const num = document.getElementById("numItems").value;
  const values = [], weights = [];
  const capacity = parseFloat(document.getElementById("capacity").value);
  const algoType = document.getElementById("algoType").value;

  for (let i = 0; i < num; i++) {
    values.push(parseFloat(document.getElementById(`value${i}`).value));
    weights.push(parseFloat(document.getElementById(`weight${i}`).value));
  }

  if (algoType === "01") {
    const result = zeroOne(values, weights, capacity);
    displayResult(result.totalValue, result.selectedItems, "0/1 Knapsack");
  } else {
    const result = fractionalKnapsack(values, weights, capacity);
    displayResult(result.totalValue, result.selectedItems, "Fractional Knapsack");
  }
}

// ---------- 0/1 Knapsack (your logic) ----------
function zeroOne(values, weights, capacity) {
  const n = values.length;
  let ratio = [];
  let cap = 0;

  for (let i = 0; i < n; i++) {
    ratio.push([values[i] / weights[i], weights[i], values[i], 0]);
  }

  ratio.sort((a, b) => b[0] - a[0]);

  for (let i = 0; i < n; i++) {
    const [r, w, v] = ratio[i];
    if (cap + w <= capacity) {
      ratio[i][3] = 1;
      cap += w;
    } else {
      ratio[i][3] = 0;
    }
  }

  let totalVal = 0;
  let selected = [];
  for (let [r, w, v, z] of ratio) {
    if (z === 1) {
      totalVal += v;
      selected.push(`(Value: ${v}, Weight: ${w})`);
    }
  }

  return { totalValue: totalVal, selectedItems: selected };
}

// ---------- Fractional Knapsack (your logic) ----------
function fractionalKnapsack(values, weights, capacity) {
  const n = values.length;
  let ratio = [];

  for (let i = 0; i < n; i++) {
    ratio.push([values[i] / weights[i], values[i], weights[i]]);
  }

  ratio.sort((a, b) => b[0] - a[0]);

  let totalValue = 0;
  let remaining = capacity;
  let selected = [];

  for (let [r, v, w] of ratio) {
    if (remaining >= w) {
      totalValue += v;
      selected.push(`(Value: ${v}, Weight: ${w}, 100%)`);
      remaining -= w;
    } else {
      let fraction = remaining / w;
      totalValue += fraction * v;
      selected.push(`(Value: ${v}, Weight: ${w}, ${Math.round(fraction * 100)}%)`);
      break;
    }
  }

  return { totalValue: totalValue.toFixed(2), selectedItems: selected };
}

// ---------- Display Output ----------
function displayResult(value, items, algoName) {
  document.getElementById("maxValue").innerHTML =
    `<b>Algorithm:</b> ${algoName}<br><b>Maximum Profit:</b> ₹${value}`;
  document.getElementById("selectedItems").innerHTML =
    `<b>Items Selected:</b> ${items.join(", ")}`;
}
