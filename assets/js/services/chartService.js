const CHART_COLORS = {
  navy: "#1E293B",
  terracotta: "#E36414",
  green: "#10B981",
  gray: "#94A3B8"
};

function destroyChartInstance(chartInstance) {
  if (chartInstance && typeof chartInstance.destroy === "function") {
    chartInstance.destroy();
  }
}

function buildYAxisConfig(beginAtZero) {
  return {
    beginAtZero: beginAtZero,
    ticks: {
      callback: function (value) {
        return window.formatAngka ? window.formatAngka(value) : value;
      },
      color: CHART_COLORS.gray,
      font: { size: 11 }
    },
    grid: {
      color: "rgba(148, 163, 184, 0.15)",
      drawBorder: false
    }
  };
}

function buildXAxisConfig() {
  return {
    ticks: {
      color: CHART_COLORS.gray,
      font: { size: 11 }
    },
    grid: {
      display: false,
      drawBorder: false
    }
  };
}

function buildRupiahTooltip() {
  return {
    callbacks: {
      label: function (context) {
        const label = context.dataset.label || "";
        const value = context.parsed.y;
        const formatted = window.formatRupiah ? window.formatRupiah(value) : value;
        return label ? `${label}: ${formatted}` : formatted;
      }
    }
  };
}

function renderLineChart(canvasId, labels, dataValues, datasetLabel, title = "") {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof Chart === "undefined") return null;

  return new Chart(canvas, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: datasetLabel,
          data: dataValues,
          borderColor: CHART_COLORS.terracotta,
          backgroundColor: "rgba(227, 100, 20, 0.1)",
          borderWidth: 2,
          tension: 0.3,
          fill: true,
          pointRadius: 4,
          pointHoverRadius: 6,
          pointBackgroundColor: "#FFFFFF",
          pointBorderColor: CHART_COLORS.terracotta,
          pointBorderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: Boolean(title),
          text: title,
          color: CHART_COLORS.navy,
          font: { size: 14, weight: "600" },
          padding: { bottom: 12 }
        },
        tooltip: buildRupiahTooltip()
      },
      scales: {
        x: buildXAxisConfig(),
        y: buildYAxisConfig(false)
      }
    }
  });
}

function renderBarChart(canvasId, labels, dataValues, datasetLabel, title = "") {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof Chart === "undefined") return null;

  return new Chart(canvas, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: datasetLabel,
          data: dataValues,
          backgroundColor: CHART_COLORS.navy,
          borderRadius: 4,
          borderSkipped: false,
          maxBarThickness: 48
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: Boolean(title),
          text: title,
          color: CHART_COLORS.navy,
          font: { size: 14, weight: "600" },
          padding: { bottom: 12 }
        },
        tooltip: buildRupiahTooltip()
      },
      scales: {
        x: buildXAxisConfig(),
        y: buildYAxisConfig(true)
      }
    }
  });
}

function renderMultiLineChart(canvasId, labels, datasetsArray, title = "") {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof Chart === "undefined") return null;

  const datasets = (datasetsArray || []).map((item) => ({
    label: item.label,
    data: item.data,
    borderColor: item.color || CHART_COLORS.terracotta,
    backgroundColor: "transparent",
    borderWidth: 2,
    tension: 0.3,
    fill: false,
    pointRadius: 3,
    pointHoverRadius: 5,
    pointBackgroundColor: "#FFFFFF",
    pointBorderColor: item.color || CHART_COLORS.terracotta,
    pointBorderWidth: 2
  }));

  return new Chart(canvas, {
    type: "line",
    data: {
      labels: labels,
      datasets: datasets
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top",
          labels: {
            color: CHART_COLORS.navy,
            font: { size: 12 },
            usePointStyle: true,
            pointStyle: "circle",
            padding: 16
          }
        },
        title: {
          display: Boolean(title),
          text: title,
          color: CHART_COLORS.navy,
          font: { size: 14, weight: "600" },
          padding: { bottom: 12 }
        },
        tooltip: buildRupiahTooltip()
      },
      scales: {
        x: buildXAxisConfig(),
        y: buildYAxisConfig(false)
      }
    }
  });
}

if (typeof window !== "undefined") {
  window.CHART_COLORS = CHART_COLORS;
  window.chartService = {
    destroyChartInstance: destroyChartInstance,
    renderLineChart: renderLineChart,
    renderBarChart: renderBarChart,
    renderMultiLineChart: renderMultiLineChart
  };
}