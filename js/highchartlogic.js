const chartPool = new Map();
const chartElements = new Map();
let lastMouse = 0;

function initContainers(container) {
    const frag = document.createDocumentFragment();
    src.datasets.forEach((ds, i) => {
        const div = document.createElement("div");
        div.id = `chart-${i}`;
        div.className = "chart";
        div.style.display = ds.ok ? "block" : "none";
        div.dataset.index = i;
        frag.appendChild(div);
        chartElements.set(i, div);
    });
    container.appendChild(frag);
}

function createChart(div, ds, idx) {
    const chart = Highcharts.chart(div, {
        accessibility: { enabled: false },
        chart: {
            type: "spline",
            zoomType: "x",
            marginLeft: 40,
            spacingTop: 20,
            spacingBottom: 20,
        },
        title: {
            text: `${ds.name}  ${ds.comment} ${ds.uint}`,
            align: "left",
            margin: 0,
            x: 30,
        },
        credits: { enabled: false },
        legend: { enabled: false },
        boost: {
            useGPUTranslations: true,
            usePreAllocated: true,
            seriesThreshold: 1,
            allowForce: true,
        },
        xAxis: {
            type: "datetime",
            crosshair: true,
            events: { setExtremes: syncExtremes },
            labels: { format: "{value}" },
        },
        yAxis: { title: { text: null } },
        tooltip: {
            positioner: function () {
                return { x: this.chart.chartWidth - this.label.width, y: 10 };
            },
            borderWidth: 0,
            backgroundColor: "none",
            headerFormat: "",
            shadow: false,
            style: { fontSize: "18px" },
            formatter: function () {
                return (
                    '<span class="k_value">' +
                    parseFloat(this.y.toFixed(3)) +
                    '</span><span class="k_min"> (0x' +
                    this.y.toString(16).toUpperCase() +
                    ")</span>"
                    // 时间戳
                    + '<span class="k_md"> time:' +
                     this.x.toFixed(3) +
                    "</span>"
                );
            },
        },
        plotOptions: {
            spline: {
                marker: { radius: 2 },
                lineWidth: 1.5,
                states: { hover: { lineWidth: 1.5 } },
            },
        },
        series: [
            {
                lineWidth: 1.5,
                data: ds.data,
                name: `${ds.comment} [${ds.name}]`,
                type: ds.type || "spline",
                color: Highcharts.getOptions().colors[idx % 10],
                turboThreshold: 0,
                fillOpacity: 0.3,
            },
        ],
    });
    chartPool.set(idx, chart);
    return chart;
}

function updateCharts() {
    src.datasets.forEach((ds, i) => {
        const div = chartElements.get(i);
        if (ds.ok) {
            div.style.display = "block";
            if (!chartPool.has(i)) createChart(div, ds, i);
        } else {
            div.style.display = "none";
        }
    });
}

function syncExtremes(e) {
    const thisChart = this.chart;
    if (e.trigger !== "syncExtremes") {
        chartPool.forEach((chart) => {
            if (chart !== thisChart && chart.xAxis[0].setExtremes) {
                chart.xAxis[0].setExtremes(e.min, e.max, undefined, false, {
                    trigger: "syncExtremes",
                });
            }
        });
    }
}

function highlightPoint(e) {
    const now = Date.now();
    if (now - lastMouse < 16) return;
    lastMouse = now;

    chartPool.forEach((chart) => {
        if (!chart.renderTo.offsetParent) return;
        const evt = chart.pointer.normalize(e);
        const pt = chart.series[0].searchPoint(evt, true);
        if (pt) pt.highlight(e);
    });
}

function addEventListeners(container) {
    ["mousemove", "touchmove", "touchstart"].forEach((type) => {
        container.addEventListener(type, highlightPoint);
    });
}

Highcharts.Pointer.prototype.reset = () => undefined;
Highcharts.Point.prototype.highlight = function (e) {
    this.onMouseOver();
    this.series.chart.tooltip.refresh(this);
    this.series.chart.xAxis[0].drawCrosshair(e, this);
};

function initHighchartLogic() {
    const container = document.getElementById("container");
    addEventListeners(container);
    initContainers(container);
    updateCharts();
}

// 导出初始化函数供外部调用
window.initHighchartLogic = initHighchartLogic;
