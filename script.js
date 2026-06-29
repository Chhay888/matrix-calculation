function createMatrix() {
  let n = parseInt(document.getElementById("size").value);
  let container = document.getElementById("matrixContainer");
  container.innerHTML = "";
  let table = document.createElement("table");
  table.id = "matrix";
  for (let i = 0; i < n; i++) {
    let row = document.createElement("tr");
    for (let j = 0; j < n; j++) {
      let cell = document.createElement("td");
      let input = document.createElement("input");
      input.type = "number";
      input.value = 0;
      input.id = "m" + i + j;
      cell.appendChild(input);
      row.appendChild(cell);
    }
    table.appendChild(row);
  }
  container.appendChild(table);
}

// Clear "0" instantly when clicked
document.addEventListener("click", function(e) {
  if (e.target.tagName === "INPUT" && e.target.type === "number") {
    if (e.target.value === "0") {
      e.target.value = "";
    }
  }
});

function getMatrix() {
  let n = parseInt(document.getElementById("size").value);
  let matrix = [];
  for (let i = 0; i < n; i++) {
    matrix[i] = [];
    for (let j = 0; j < n; j++) {
      matrix[i][j] = parseFloat(document.getElementById("m" + i + j).value || 0);
    }
  }
  return matrix;
}

function determinant(m) {
  let n = m.length;
  if (n === 1) return m[0][0];
  if (n === 2) return m[0][0]*m[1][1] - m[0][1]*m[1][0];
  let det = 0;
  for (let j = 0; j < n; j++) {
    let sub = m.slice(1).map(row => row.filter((_, col) => col !== j));
    det += (j % 2 === 0 ? 1 : -1) * m[0][j] * determinant(sub);
  }
  return det;
}

function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}

function toFraction(x) {
  if (x === 0) return "0/1";
  let sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  let denominator = 1000;
  let numerator = Math.round(x * denominator);
  let g = gcd(numerator, denominator);
  numerator = (numerator / g) * sign;
  denominator = denominator / g;
  return numerator + "/" + denominator;
}

function inverseMatrix(m) {
  let n = m.length;
  let det = determinant(m);
  if (det === 0) return null;

  let cof = [];
  for (let i = 0; i < n; i++) {
    cof[i] = [];
    for (let j = 0; j < n; j++) {
      let sub = m.filter((_, row) => row !== i)
                 .map(row => row.filter((_, col) => col !== j));
      cof[i][j] = ((i+j)%2===0 ? 1 : -1) * determinant(sub);
    }
  }

  let adj = [];
  for (let i = 0; i < n; i++) {
    adj[i] = [];
    for (let j = 0; j < n; j++) {
      adj[i][j] = cof[j][i];
    }
  }

  let inv = [];
  for (let i = 0; i < n; i++) {
    inv[i] = [];
    for (let j = 0; j < n; j++) {
      inv[i][j] = adj[i][j] / det;
    }
  }
  return inv;
}

function displayMatrix(matrix) {
  let table = document.createElement("table");
  for (let i = 0; i < matrix.length; i++) {
    let row = document.createElement("tr");
    for (let j = 0; j < matrix[i].length; j++) {
      let cell = document.createElement("td");
      let val = matrix[i][j];
      cell.textContent = toFraction(val) + " (" + val.toFixed(2) + ")";
      row.appendChild(cell);
    }
    table.appendChild(row);
  }
  return table;
}
function computeInverse() {
  let m = getMatrix();
  let det = determinant(m);
  let resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";}
  function clearAll() {
  // Reset matrix size back to default
  document.getElementById("size").value = 3;

  // Clear the matrix container
  document.getElementById("matrixContainer").innerHTML = "";

  // Clear the result section
  document.getElementById("result").innerHTML = "";
}
function createMatrix() {
  let n = parseInt(document.getElementById("size").value);
  let container = document.getElementById("matrixContainer");
  container.innerHTML = "";
  let table = document.createElement("table");
  table.id = "matrix";
  for (let i = 0; i < n; i++) {
    let row = document.createElement("tr");
    for (let j = 0; j < n; j++) {
      let cell = document.createElement("td");
      let input = document.createElement("input");
      input.type = "number";
      input.value = 0;
      input.id = "m" + i + j;
      cell.appendChild(input);
      row.appendChild(cell);
    }
    table.appendChild(row);
  }
  container.appendChild(table);
}

// Clear "0" instantly when clicked
document.addEventListener("click", function(e) {
  if (e.target.tagName === "INPUT" && e.target.type === "number") {
    if (e.target.value === "0") {
      e.target.value = "";
    }
  }
});

function getMatrix() {
  let n = parseInt(document.getElementById("size").value);
  let matrix = [];
  for (let i = 0; i < n; i++) {
    matrix[i] = [];
    for (let j = 0; j < n; j++) {
      matrix[i][j] = parseFloat(document.getElementById("m" + i + j).value || 0);
    }
  }
  return matrix;
}

function determinant(m) {
  let n = m.length;
  if (n === 1) return m[0][0];
  if (n === 2) return m[0][0]*m[1][1] - m[0][1]*m[1][0];
  let det = 0;
  for (let j = 0; j < n; j++) {
    let sub = m.slice(1).map(row => row.filter((_, col) => col !== j));
    det += (j % 2 === 0 ? 1 : -1) * m[0][j] * determinant(sub);
  }
  return det;
}

function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}

function toFraction(x) {
  if (x === 0) return "0/1";
  let sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  let denominator = 1000;
  let numerator = Math.round(x * denominator);
  let g = gcd(numerator, denominator);
  numerator = (numerator / g) * sign;
  denominator = denominator / g;
  return numerator + "/" + denominator;
}

function inverseMatrix(m) {
  let n = m.length;
  let det = determinant(m);
  if (det === 0) return null;

  let cof = [];
  for (let i = 0; i < n; i++) {
    cof[i] = [];
    for (let j = 0; j < n; j++) {
      let sub = m.filter((_, row) => row !== i)
                 .map(row => row.filter((_, col) => col !== j));
      cof[i][j] = ((i+j)%2===0 ? 1 : -1) * determinant(sub);
    }
  }

  let adj = [];
  for (let i = 0; i < n; i++) {
    adj[i] = [];
    for (let j = 0; j < n; j++) {
      adj[i][j] = cof[j][i];
    }
  }

  let inv = [];
  for (let i = 0; i < n; i++) {
    inv[i] = [];
    for (let j = 0; j < n; j++) {
      inv[i][j] = adj[i][j] / det;
    }
  }
  return inv;
}

function displayMatrix(matrix) {
  let table = document.createElement("table");
  table.style.margin = "10px auto"; // center output
  for (let i = 0; i < matrix.length; i++) {
    let row = document.createElement("tr");
    for (let j = 0; j < matrix[i].length; j++) {
      let cell = document.createElement("td");
      let val = matrix[i][j];
      cell.textContent = toFraction(val) + " (" + val.toFixed(2) + ")";
      row.appendChild(cell);
    }
    table.appendChild(row);
  }
  return table;
}

function computeInverse() {
  let m = getMatrix();
  let det = determinant(m);
  let resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";

  if (det === 0) {
    resultDiv.textContent = "❌ Matrix is not invertible because determinant = 0 (rows/columns are dependent).";
  } else {
    let inv = inverseMatrix(m);
    resultDiv.textContent = "✅ Matrix is invertible. Determinant = " + det.toFixed(2);
    resultDiv.appendChild(displayMatrix(inv));
  }
}

