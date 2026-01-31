'use client';

interface RiskGaugeProps {
    score: number;
    size?: number;
}

export default function RiskGauge({ score, size = 200 }: RiskGaugeProps) {
    const radius = (size - 24) / 2;
    const circumference = 2 * Math.PI * radius;
    const progress = ((100 - score) / 100) * circumference;

    // Determine color based on score
    const getColor = (score: number) => {
        if (score >= 60) return 'var(--risk-high)';
        if (score >= 30) return 'var(--risk-medium)';
        return 'var(--risk-low)';
    };

    const getLabel = (score: number) => {
        if (score >= 60) return 'High Risk';
        if (score >= 30) return 'Medium Risk';
        return 'Low Risk';
    };

    return (
        <div className="risk-gauge" style={{ width: size, height: size }}>
            <svg
                className="risk-gauge-circle"
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
            >
                <circle
                    className="risk-gauge-bg"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                />
                <circle
                    className="risk-gauge-progress"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    style={{
                        stroke: getColor(score),
                        strokeDasharray: circumference,
                        strokeDashoffset: progress
                    }}
                />
            </svg>
            <div className="risk-gauge-center">
                <span
                    className="risk-gauge-score"
                    style={{ color: getColor(score) }}
                >
                    {score}
                </span>
                <span className="risk-gauge-label">{getLabel(score)}</span>
            </div>
        </div>
    );
}
