import { Box, Card, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';

function DonutChartBody({ chart }) {
  const totalValue = chart.segments.reduce((sum, seg) => sum + seg.value, 0) || 1;

  let currentPercent = 0;
  const gradientStops = chart.segments.map((seg) => {
    const start = currentPercent;
    currentPercent += (seg.value / totalValue) * 100;
    return `${seg.color} ${start}% ${currentPercent}%`;
  });

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2.5,
      }}
    >
      {/* Donut ring using a CSS conic-gradient circle + white center cutout */}
      <Box
        role="img"
        aria-label={`${chart.total} ${chart.totalLabel}`}
        sx={{
          width: 116,
          height: 116,
          borderRadius: '50%',
          background: `conic-gradient(${gradientStops.join(', ')})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            width: 82,
            height: 82,
            borderRadius: '50%',
            bgcolor: 'background.paper',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography sx={{ fontSize: '20px', fontWeight: 700, lineHeight: '24px' }}>
            {chart.total}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {chart.totalLabel}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        {chart.segments.map((seg) => (
          <Box key={seg.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 11,
                height: 11,
                borderRadius: '3px',
                bgcolor: seg.color,
                flexShrink: 0,
              }}
            />
            <Typography variant="body2">{seg.label}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function SegmentedBarBody({ chart }) {
  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
          <Typography sx={{ fontSize: '20px', fontWeight: 700 }}>{chart.total}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {chart.totalLabel}
          </Typography>
        </Box>

        <Box
          role="img"
          aria-label={`${chart.total} ${chart.totalLabel}`}
          sx={{
            width: '100%',
            height: 14,
            borderRadius: '9999px',
            overflow: 'hidden',
            display: 'flex',
            bgcolor: '#CBD5E1',
          }}
        >
          {chart.segments.map((seg) => (
            <Box key={seg.label} sx={{ width: `${seg.widthPct}%`, bgcolor: seg.color }} />
          ))}
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1 }}>
        {chart.segments.map((seg) => (
          <Box key={seg.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 11,
                height: 11,
                borderRadius: '3px',
                bgcolor: seg.color,
                flexShrink: 0,
              }}
            />
            <Typography variant="body2">{seg.label}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function WidgetBody({ widget }) {
  const { chart } = widget;

  if (chart?.type === 'donut') return <DonutChartBody chart={chart} />;
  if (chart?.type === 'bar') return <SegmentedBarBody chart={chart} />;
  if (chart?.type === 'empty-graph') {
    return (
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
        <InsertChartOutlinedIcon sx={{ fontSize: 42, color: '#94A3B8' }} />
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {chart.message || widget.text}
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', p: 2, borderRadius: '10px', bgcolor: '#F8FAFC', border: '1px solid #F1F5F9' }}>
      <Typography variant="body1" sx={{ color: 'text.secondary', whiteSpace: 'pre-line', wordBreak: 'break-word' }}>
        {widget.text}
      </Typography>
    </Box>
  );
}

function WidgetCard({ widget, onRemove }) {
  return (
    <Card
      sx={{
        p: 2.5,
        minHeight: 220,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: 'background.paper',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1, mb: 1.5 }}>
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
          {widget.name}
        </Typography>

        <IconButton
          size="small"
          aria-label={`Remove ${widget.name} widget`}
          onClick={() => onRemove(widget.id)}
          sx={{
            color: 'text.secondary',
            mt: -0.5,
            mr: -0.5,
            '&:hover': { bgcolor: '#F8FAFC', color: 'error.main' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <WidgetBody widget={widget} />
    </Card>
  );
}

export default WidgetCard;
