const calc = document.getElementById("conte");
const arrivals = document.getElementById("arrivals");
const service = document.getElementById("service");
const time = document.getElementById("time");
const number = document.getElementById("number");
const container = document.getElementById("diagram");
// let arrivalsTime = 1 / arrivals.value;
// let serviceTime = 1 / service.value;
document.getElementById("btn").addEventListener("click", function () {
  displayCalc();
  drawFullDiagram();
});

function displayCalc() {
  document.getElementById("conte").innerHTML = `
              <div class="col-lg-6 pt-3">
            <h3>The Arrival rate (&lambda;) = 1 / ${
              arrivals.value ? arrivals.value : "&lambda;"
            }</h3>
          </div>
          <div class="col-lg-6 pt-3">
            <h3>The Service rate (&mu;) = 1 / ${
              service.value ? service.value : "&mu;"
            }</h3>
          </div>
          <div class="col-lg-12 mt-3 pb-3">
            <h3 class="fw-bold">
              Number Of Customers In The System At n(${time.value})=  ${
    Math.floor(time.value / arrivals.value) -
    Math.floor((time.value - arrivals.value) * (1 / service.value))
  }
            </h3>
          </div>
          <div class="col-lg-12 mt-3 pb-3">
            <h3 class="fw-bold  ">
              The Waiting To Customers  W<sub>q</sub>(${
                number.value ? number.value : "n"
              })=  ${
    number.value
      ? (service.value - arrivals.value) * (number.value - 1)
      : "enter the number of customer "
  }
            </h3>
          </div>
  `;
}

function drawFullDiagram() {
  const arrivals = document
    .getElementById("arrivals")
    .value.split(",")
    .map(Number);
  console.log(arrivals);

  const service = document
    .getElementById("service")
    .value.split(",")
    .map(Number);
  console.log(service);

  const departures = service.map((s, i) => s + 2); // simple assumption: service time=2
  const maxTime = Math.max(...arrivals, ...service, ...departures) + 13;
  container.innerHTML = "";
  const layers = ["A customer arrives", "A customer enters to be served"];

  // create rows
  layers.forEach((title) => {
    const row = document.createElement("div");
    row.style.position = "relative";
    row.style.height = "140px";
    row.style.borderBottom = "2px solid #000";

    const label = document.createElement("div");
    label.innerText = title;
    label.style.position = "absolute";
    label.style.left = "0";
    label.style.top = "0";
    row.appendChild(label);

    for (let i = 0; i <= maxTime; i++) {
      const line = document.createElement("div");
      line.style.position = "absolute";
      line.style.left = i * 40 + "px";
      line.style.top = "0";
      line.style.bottom = "0";
      line.style.width = "1px";
      line.style.borderLeft = "1px dotted gray";
      row.appendChild(line);
    }

    container.appendChild(row);
  });

  // draw X-axis
  const axis = document.createElement("div");
  axis.className = "d-flex mt-2";
  for (let i = 0; i <= maxTime; i++) {
    const tick = document.createElement("div");
    tick.style.width = "40px";
    tick.style.textAlign = "start";
    tick.innerText = i;
    axis.appendChild(tick);
  }
  container.appendChild(axis);

  // helper arrow drawing
  function drawArrows(rowIndex, data, color) {
    const rows = container.children;
    const row = rows[rowIndex];
    data.forEach((t, i) => {
      const wrap = document.createElement("div");
      wrap.style.position = "absolute";
      wrap.style.left = t * 40 + "px";
      wrap.style.top = "45px";
      wrap.style.textAlign = "center";

      const label = document.createElement("div");
      label.innerText = "C" + (i + 1);
      label.style.color = color;

      const arrow = document.createElement("div");
      arrow.style.width = "3px";
      arrow.style.height = "70px";
      arrow.style.background = color;

      wrap.appendChild(label);
      wrap.appendChild(arrow);
      row.appendChild(wrap);
    });
  }

  const colors = ["red", "blue", "green", "brown", "purple", "orange"];
  drawArrows(0, arrivals, colors[0]);
  drawArrows(1, service, colors[1]);

  // draw n(t)
  const nChart = document.createElement("div");
  nChart.style.height = "200px";
  nChart.style.borderLeft = "3px solid black";
  nChart.style.borderBottom = "3px solid black";
  nChart.style.position = "relative";
  nChart.style.marginTop = "40px";

  // compute n(t)
  let points = [];
  for (let t = 0; t <= maxTime; t++) {
    let count =
      arrivals.filter((a) => a <= t).length -
      departures.filter((d) => d <= t).length;
    if (count < 0) count = 0;
    points.push({ t, count });
  }

  // draw steps
  points.forEach((p, i) => {
    if (i === 0) return;
    const step = document.createElement("div");
    step.style.position = "absolute";
    step.style.left = points[i - 1].t * 40 + "px";
    step.style.top = 200 - points[i - 1].count * 20 + "px";
    step.style.width = "40px";
    step.style.height = "3px";
    step.style.background = "brown";
    nChart.appendChild(step);
  });

  // Y numbers
  for (let y = 0; y <= 10; y++) {
    const yn = document.createElement("div");
    yn.innerText = y;
    yn.style.position = "absolute";
    yn.style.left = "-25px";
    yn.style.top = 200 - y * 20 + "px";
    nChart.appendChild(yn);
  }

  // X numbers under n(t)
  const axis2 = document.createElement("div");
  axis2.className = "d-flex mt-1";
  for (let i = 0; i <= maxTime; i++) {
    const t = document.createElement("div");
    t.style.width = "30px";
    t.style.textAlign = "center";
    t.innerText = i;
    axis2.appendChild(t);
  }

  container.appendChild(nChart);
  container.appendChild(axis2);
}

// cope for all code

// function drawFullDiagram() {
//   const arrivals = document
//     .getElementById("arrivals")
//     .value.split(",")
//     .map(Number);
//   console.log(arrivals);

//   const service = document
//     .getElementById("service")
//     .value.split(",")
//     .map(Number);
//   console.log(service);

//   const departures = service.map((s, i) => s + 2); // simple assumption: service time=2
//   const maxTime = Math.max(...arrivals, ...service, ...departures) + 3;

//   const container = document.getElementById("diagram");
//   container.innerHTML = "";

//   const layers = [
//     "A customer arrives",
//     "A customer enters to be served",
//     "Departures",
//   ];

//   // create rows
//   layers.forEach((title) => {
//     const row = document.createElement("div");
//     row.style.position = "relative";
//     row.style.height = "120px";
//     row.style.borderBottom = "2px solid #000";

//     const label = document.createElement("div");
//     label.innerText = title;
//     label.style.position = "absolute";
//     label.style.left = "0";
//     label.style.top = "0";
//     row.appendChild(label);

//     for (let i = 0; i <= maxTime; i++) {
//       const line = document.createElement("div");
//       line.style.position = "absolute";
//       line.style.left = i * 40 + "px";
//       line.style.top = "0";
//       line.style.bottom = "0";
//       line.style.width = "1px";
//       line.style.borderLeft = "1px dotted gray";
//       row.appendChild(line);
//     }

//     container.appendChild(row);
//   });

//   // draw X-axis
//   const axis = document.createElement("div");
//   axis.className = "d-flex mt-2";
//   for (let i = 0; i <= maxTime; i++) {
//     const tick = document.createElement("div");
//     tick.style.width = "40px";
//     tick.style.textAlign = "start";
//     tick.innerText = i;
//     axis.appendChild(tick);
//   }
//   container.appendChild(axis);

//   // helper arrow drawing
//   function drawArrows(rowIndex, data, color) {
//     const rows = container.children;
//     const row = rows[rowIndex];
//     data.forEach((t, i) => {
//       const wrap = document.createElement("div");
//       wrap.style.position = "absolute";
//       wrap.style.left = t * 40 + "px";
//       wrap.style.top = "30px";
//       wrap.style.textAlign = "center";

//       const label = document.createElement("div");
//       label.innerText = "C" + (i + 1);
//       label.style.color = color;

//       const arrow = document.createElement("div");
//       arrow.style.width = "3px";
//       arrow.style.height = "60px";
//       arrow.style.background = color;

//       wrap.appendChild(label);
//       wrap.appendChild(arrow);
//       row.appendChild(wrap);
//     });
//   }

//   const colors = ["red", "blue", "green", "brown", "purple", "orange"];
//   drawArrows(0, arrivals, colors[0]);
//   drawArrows(1, service, colors[1]);
//   drawArrows(2, departures, colors[2]);

//   // draw n(t)
//   const nChart = document.createElement("div");
//   nChart.style.height = "200px";
//   nChart.style.borderLeft = "3px solid black";
//   nChart.style.borderBottom = "3px solid black";
//   nChart.style.position = "relative";
//   nChart.style.marginTop = "40px";

//   // compute n(t)
//   let points = [];
//   for (let t = 0; t <= maxTime; t++) {
//     let count =
//       arrivals.filter((a) => a <= t).length -
//       departures.filter((d) => d <= t).length;
//     if (count < 0) count = 0;
//     points.push({ t, count });
//   }

//   // draw steps
//   points.forEach((p, i) => {
//     if (i === 0) return;
//     const step = document.createElement("div");
//     step.style.position = "absolute";
//     step.style.left = points[i - 1].t * 40 + "px";
//     step.style.top = 200 - points[i - 1].count * 20 + "px";
//     step.style.width = "40px";
//     step.style.height = "3px";
//     step.style.background = "brown";
//     nChart.appendChild(step);
//   });

//   // Y numbers
//   for (let y = 0; y <= 10; y++) {
//     const yn = document.createElement("div");
//     yn.innerText = y;
//     yn.style.position = "absolute";
//     yn.style.left = "-25px";
//     yn.style.top = 200 - y * 20 + "px";
//     nChart.appendChild(yn);
//   }

//   // X numbers under n(t)
//   const axis2 = document.createElement("div");
//   axis2.className = "d-flex mt-1";
//   for (let i = 0; i <= maxTime; i++) {
//     const t = document.createElement("div");
//     t.style.width = "40px";
//     t.style.textAlign = "center";
//     t.innerText = i;
//     axis2.appendChild(t);
//   }

//   container.appendChild(nChart);
//   container.appendChild(axis2);
// }
