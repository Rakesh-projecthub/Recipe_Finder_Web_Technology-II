function DataChart({ data, labels, title }) {
  const chartRef = React.useRef(null);
  React.useEffect(() => {
    if (!window.Chart) return;
    if (chartRef.current && data && labels) {
      if (chartRef.current._chartInstance) {
        chartRef.current._chartInstance.destroy();
      }
      chartRef.current._chartInstance = new window.Chart(chartRef.current, {
        type: 'pie',
        data: {
          labels,
          datasets: [{
            data,
            backgroundColor: ['#0d6efd','#6f42c1','#fd7e14','#20c997','#ffc107','#dc3545'],
          }]
        },
        options: {
          responsive: true,
          plugins: { legend: { position: 'bottom' }, title: { display: !!title, text: title } }
        }
      });
    }
  }, [data, labels, title]);
  return <canvas ref={chartRef} style={{maxWidth:'350px'}}></canvas>;
}

window.DataChart = DataChart;