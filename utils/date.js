export function today() { return dateStr(new Date()) }
export function dateStr(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export function fmtDateTime(iso) {
    if (!iso) return '-'
    const d = new Date(iso)
    if (isNaN(d.getTime())) return '-'
    return `${dateStr(d)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}
export function startOfToday() { const d = new Date(); d.setHours(0, 0, 0, 0); return d }
export function diffDays(start, end) {
    return Math.round((new Date(end + 'T00:00:00') - new Date(start + 'T00:00:00')) / 86400000)
}
export function lastDays(n) {
    const out = [], base = startOfToday()
    for (let i = n - 1; i >= 0; i--) { const d = new Date(base); d.setDate(d.getDate() - i); out.push(dateStr(d)) }
    return out
}
export function weekdayCN(d = new Date()) {
    return ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'][d.getDay()]
}
export default { today, dateStr, fmtDateTime, startOfToday, diffDays, lastDays, weekdayCN }
