const toMPH = (ms) => ms * 2.23694

export const formatSpeed = (ms, isMetric) => {
    if (isMetric) {
        return `${Math.round(ms)} m/s`
    }

    const mph = toMPH(ms);
    return `${Math.round(mph)} mph`;
};